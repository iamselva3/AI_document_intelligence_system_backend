import multer from 'multer';
import path from 'path';

const storage = multer.memoryStorage();
export default multer({ 
    storage,
    limits: { fileSize: 15 * 1024 * 1024 }, 
    fileFilter: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        if (file.mimetype === 'application/pdf' || ext === '.pdf') {
            cb(null, true);
        } else {
            const err = new Error('Only PDF format is supported for invoice uploads.');
            err.status = 400;
            cb(err);
        }
    }
});
