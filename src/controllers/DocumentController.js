import * as S3StorageService from '../infrastructure/storage/S3StorageService.js';
import * as InvoiceRepository from '../infrastructure/database/repositories/InvoiceRepository.js';
import { addDocumentJob } from '../infrastructure/queue/BullQueueService.js';
import { forceReprocessDocument } from '../usecases/ReprocessingUseCase.js';

export const uploadDocument = async (req, res, next) => {
    try {
        let files = [];
        if (req.files) {
            if (req.files.document) files = [...files, ...req.files.document];
            if (req.files.documents) files = [...files, ...req.files.documents];
        } else if (req.file) {
            files = [req.file];
        }

        if (files.length === 0) throw new Error("No PDF files provided");

        const results = [];

        for (const file of files) {
            const uploadResult = await S3StorageService.uploadFile(
                file.buffer, 
                file.originalname, 
                file.mimetype
            );

            const document = await InvoiceRepository.createDocument({
                originalFileName: file.originalname,
                s3Key: uploadResult.key,
                s3Url: uploadResult.s3Uri
            });

            await addDocumentJob(document._id, uploadResult.key);
            results.push({
                success: true,
                documentId: document._id,
                fileName: file.originalname
            });
        }

        return res.status(202).json({
            success: true,
            message: `${results.length} document(s) uploaded and queued for processing`,
            data: results
        });
    } catch (error) {
        next(error);
    }
};

export const getDocuments = async (req, res, next) => {
    try {
        const documents = await InvoiceRepository.getAllDocuments(100);
        return res.status(200).json({ success: true, data: documents });
    } catch (error) {
        next(error);
    }
};

export const getDocumentDetails = async (req, res, next) => {
    try {
        const { id } = req.params;
        const details = await InvoiceRepository.getDocumentDetails(id);
        
        if (!details.document) return res.status(404).json({ success: false, error: 'Document Process Not Found' });

        const signedPdfUrl = await S3StorageService.getSignedUrlFromKey(details.document.s3Key);

        return res.status(200).json({
            success: true,
            data: {
                ...details,
                displayUrl: signedPdfUrl
            }
        });
    } catch (error) {
        next(error);
    }
};

export const reprocessDocument = async (req, res, next) => {
    try {
        const { id } = req.params;
        const result = await forceReprocessDocument(id);
        return res.status(200).json({
            success: true,
            message: "Reprocessing completed",
            data: result
        });
    } catch (error) {
        next(error);
    }
};

export const updateInvoiceFields = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updates = req.body; 
        const invoice = await InvoiceRepository.saveExtractedInvoice(id, updates);
        return res.status(200).json({ success: true, data: invoice });
    } catch (error) {
        next(error);
    }
};
