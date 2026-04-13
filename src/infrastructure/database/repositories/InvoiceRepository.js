import InvoiceModel from '../models/Invoice.js';
import DocumentModel from '../models/Document.js';
import ProcessingLogModel from '../models/ProcessingLog.js';

export const createDocument = async (data) => {
    return await DocumentModel.create(data);
};

export const updateDocumentStatus = async (id, status, updates = {}) => {
    return await DocumentModel.findByIdAndUpdate(id, { status, ...updates }, { new: true });
};

export const saveExtractedInvoice = async (documentId, invoiceData, rawJson = {}) => {
    return await InvoiceModel.findOneAndUpdate(
        { documentId },
        { ...invoiceData, rawJson },
        { upsert: true, new: true }
    );
};

export const getDocumentDetails = async (id) => {
    const document = await DocumentModel.findById(id).lean();
    const invoice = await InvoiceModel.findOne({ documentId: id }).lean();
    const logs = await ProcessingLogModel.find({ documentId: id }).sort({ timestamp: 1 }).lean();
    return { document, invoice, logs };
};

export const getAllDocuments = async (limit = 100, skip = 0) => {
    return await DocumentModel.find().sort({ uploadedAt: -1 }).skip(skip).limit(limit).lean();
};

export const logProcessingStage = async (documentId, stage, status, message = '') => {
    return await ProcessingLogModel.create({ documentId, stage, status, message });
};
