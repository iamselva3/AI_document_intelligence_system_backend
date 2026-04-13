import express from 'express';
import uploadMiddleware from '../middleware/uploadMiddleware.js';
import * as DocumentController from '../controllers/DocumentController.js';

const router = express.Router();

router.post('/', uploadMiddleware.fields([{ name: 'document' }, { name: 'documents' }]), DocumentController.uploadDocument);
router.get('/', DocumentController.getDocuments);
router.get('/:id', DocumentController.getDocumentDetails);
router.post('/reprocess/:id', DocumentController.reprocessDocument);
router.put('/:id', DocumentController.updateInvoiceFields);

export default router;
