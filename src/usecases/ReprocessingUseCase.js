import { processDocumentLogic } from './DocumentProcessingUseCase.js';
import * as InvoiceRepository from '../infrastructure/database/repositories/InvoiceRepository.js';

export const forceReprocessDocument = async (documentId) => {
    const { document } = await InvoiceRepository.getDocumentDetails(documentId);
    if (!document) throw new Error("Document not found");

    await InvoiceRepository.updateDocumentStatus(documentId, 'QUEUED', { errorMessage: null, validationErrors: [] });
    await InvoiceRepository.logProcessingStage(documentId, 'REPROCESSING', 'STARTED', 'User requested manual reprocess');
    
    await processDocumentLogic(documentId, document.s3Key);
    
    return await InvoiceRepository.getDocumentDetails(documentId);
};
