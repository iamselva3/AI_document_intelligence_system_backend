import dotenv from 'dotenv';
dotenv.config();

export const aiConfig = {
    // Primary: Groq free tier (llama-3.3-70b-versatile) — fast & generous quota
    provider: 'groq',
    apiKey: process.env.GROQ_API_KEY,
    model: 'llama-3.3-70b-versatile',
};
