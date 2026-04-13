import mongoose from 'mongoose';

const DocumentSchema = new mongoose.Schema({
    originalFileName: { type: String, required: true },
    s3Key: { type: String, required: true },
    s3Url: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['UPLOADED', 'QUEUED', 'PROCESSING', 'COMPLETED', 'FAILED'], 
        default: 'UPLOADED' 
    },
    uploadedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    processingTimeMs: { type: Number },
    confidenceScore: { type: Number }, // 0 to 100
    validationErrors: [{ type: String }],
    extractionMethod: { type: String },
    errorMessage: { type: String }
}, { timestamps: true });

export default mongoose.model('Document', DocumentSchema);
