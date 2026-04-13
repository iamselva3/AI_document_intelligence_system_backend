import { extractTextFromPDF } from '../infrastructure/ai/OCRService.js';
import { processInvoiceExtraction } from './InvoiceExtractionUseCase.js';
import { validateExtractedData } from './ValidationUseCase.js';
import * as InvoiceRepository from '../infrastructure/database/repositories/InvoiceRepository.js';
import { getFileBuffer } from '../infrastructure/storage/S3StorageService.js';

export const processDocumentLogic = async (documentId, s3Key) => {
    const startTime = Date.now();
    try {
        await InvoiceRepository.updateDocumentStatus(documentId, 'PROCESSING');
        await InvoiceRepository.logProcessingStage(documentId, 'DOWNLOAD_S3', 'STARTED');
        
        const pdfBuffer = await getFileBuffer(s3Key);
        await InvoiceRepository.logProcessingStage(documentId, 'DOWNLOAD_S3', 'SUCCESS');

        await InvoiceRepository.logProcessingStage(documentId, 'OCR', 'STARTED');
        const rawText = await extractTextFromPDF(pdfBuffer);
        await InvoiceRepository.logProcessingStage(documentId, 'OCR', 'SUCCESS', `Extracted ${rawText.length} characters`);

        await InvoiceRepository.logProcessingStage(documentId, 'AI_EXTRACTION', 'STARTED');
        const { extractedJson, extractionMethod } = await processInvoiceExtraction(rawText);
        await InvoiceRepository.logProcessingStage(documentId, 'AI_EXTRACTION', 'SUCCESS');

        await InvoiceRepository.logProcessingStage(documentId, 'VALIDATION', 'STARTED');
        const { invoice, validationResult } = validateExtractedData(extractedJson);
        await InvoiceRepository.logProcessingStage(documentId, 'VALIDATION', 'SUCCESS');

        await InvoiceRepository.saveExtractedInvoice(documentId, invoice, extractedJson);
        
        const processingTimeMs = Date.now() - startTime;
        
        await InvoiceRepository.updateDocumentStatus(documentId, 'COMPLETED', {
            processingTimeMs,
            completedAt: new Date(),
            confidenceScore: validationResult.confidenceScore,
            validationErrors: validationResult.errors,
            extractionMethod
        });

    } catch (error) {
        const processingTimeMs = Date.now() - startTime;
        await InvoiceRepository.updateDocumentStatus(documentId, 'FAILED', {
            processingTimeMs,
            errorMessage: error.message,
            completedAt: new Date()
        });
        await InvoiceRepository.logProcessingStage(documentId, 'PROCESSING', 'ERROR', error.message);
        throw error;
    }
};
