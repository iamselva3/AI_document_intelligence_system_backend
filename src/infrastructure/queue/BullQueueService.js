import Queue from 'bull';
import { processDocumentLogic } from '../../usecases/DocumentProcessingUseCase.js';
import { errorLog, infoLog } from '../../utils/logger.js';
import dotenv from 'dotenv';
dotenv.config();

let documentQueue = null;
let redisAvailable = null; // null = unknown, true/false after first probe

/**
 * Probe Redis to see if it is reachable (max 3 s).
 */
const probeRedis = () =>
    new Promise((resolve) => {
        const testQueue = new Queue('_redis_probe', process.env.REDIS_URL || 'redis://localhost:6379');
        const timer = setTimeout(() => {
            testQueue.close().catch(() => {});
            resolve(false);
        }, 3000);

        testQueue.client.once('ready', () => {
            clearTimeout(timer);
            testQueue.close().catch(() => {});
            resolve(true);
        });

        testQueue.client.once('error', () => {
            clearTimeout(timer);
            testQueue.close().catch(() => {});
            resolve(false);
        });
    });

export const initQueue = () => {
    documentQueue = new Queue('document-processing', process.env.REDIS_URL || 'redis://localhost:6379');

    documentQueue.process(async (job) => {
        const { documentId, s3Key } = job.data;
        try {
            infoLog(`[Queue] Starting background processing for Document: ${documentId}`);
            await processDocumentLogic(documentId, s3Key);
            infoLog(`[Queue] Finished processing Document: ${documentId}`);
        } catch (error) {
            errorLog(`[Queue] Error processing Document ${documentId}: ${error.message}`);
            throw error;
        }
    });

    documentQueue.on('error', (err) => {
        errorLog(`[Queue] Bull queue error: ${err.message}`);
    });
};

/**
 * Try to enqueue via Bull/Redis. If Redis is unavailable, run processing
 * directly in-process (non-blocking — fires and forgets in a background promise).
 */
export const addDocumentJob = async (documentId, s3Key) => {
    // Only probe once per server lifetime
    if (redisAvailable === null) {
        redisAvailable = await probeRedis();
        if (redisAvailable) {
            infoLog('[Queue] Redis is available — using Bull queue for background processing.');
        } else {
            infoLog('[Queue] Redis not available — falling back to direct in-process document processing.');
        }
    }

    if (redisAvailable) {
        if (!documentQueue) initQueue();
        await documentQueue.add({ documentId, s3Key }, {
            attempts: 3,
            backoff: { type: 'exponential', delay: 5000 }
        });
    } else {
        // Fire-and-forget: does NOT block the HTTP response
        setImmediate(async () => {
            try {
                infoLog(`[Direct] Starting in-process document processing for: ${documentId}`);
                await processDocumentLogic(documentId, s3Key);
                infoLog(`[Direct] Finished processing Document: ${documentId}`);
            } catch (error) {
                errorLog(`[Direct] Error processing Document ${documentId}: ${error.message}`);
            }
        });
    }
};
