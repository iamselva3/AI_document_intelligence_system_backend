import dotenv from 'dotenv';
dotenv.config();

import app from './src/app.js';
import { connectDB } from './src/config/database.js';
import { infoLog, errorLog } from './src/utils/logger.js';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            infoLog(`Server actively listening on HTTP port ${PORT}`);
        });
    } catch (e) {
        errorLog("Failed to start server");
        process.exit(1);
    }
};

startServer();
