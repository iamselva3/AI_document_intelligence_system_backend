import mongoose from 'mongoose';

const ProcessingLogSchema = new mongoose.Schema({
    documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document', required: true },
    stage: { type: String, required: true },
    status: { type: String, enum: ['STARTED', 'SUCCESS', 'ERROR'], required: true },
    message: { type: String },
    timestamp: { type: Date, default: Date.now }
});

export default mongoose.model('ProcessingLog', ProcessingLogSchema);
