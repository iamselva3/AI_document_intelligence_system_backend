import { errorLog } from '../utils/logger.js';

export default (err, req, res, next) => {
    errorLog(`[Express Error] ${err.message}`);
    const statusCode = err.statusCode || err.status || 500;
    res.status(statusCode).json({
        success: false,
        error: err.message || 'Internal Server Error'
    });
};
