import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { storageConfig } from '../../config/storage.js';
import path from 'path';
import crypto from 'crypto';

const client = new S3Client({
    region: storageConfig.region,
    credentials: {
        accessKeyId: storageConfig.accessKeyId,
        secretAccessKey: storageConfig.secretAccessKey
    }
});

export const uploadFile = async (fileBuffer, originalName, mimeType, folder = 'uploads') => {
    const fileExt = path.extname(originalName);
    const fileName = `${crypto.randomUUID()}${fileExt}`;
    const key = `${folder}/${fileName}`;

    const command = new PutObjectCommand({
        Bucket: storageConfig.bucketName,
        Key: key,
        Body: fileBuffer,
        ContentType: mimeType,
    });

    await client.send(command);

    return {
        key,
        originalName,
        bucket: storageConfig.bucketName,
        s3Uri: `s3://${storageConfig.bucketName}/${key}`
    };
};

export const getSignedUrlFromKey = async (key, expiresIn = 3600) => {
    const command = new GetObjectCommand({
        Bucket: storageConfig.bucketName,
        Key: key,
    });
    return await getSignedUrl(client, command, { expiresIn });
};

export const getFileBuffer = async (key) => {
    const command = new GetObjectCommand({
        Bucket: storageConfig.bucketName,
        Key: key
    });
    const data = await client.send(command);
    const chunks = [];
    for await (const chunk of data.Body) {
        chunks.push(chunk);
    }
    return Buffer.concat(chunks);
};
