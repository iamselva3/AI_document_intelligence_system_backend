import Groq from 'groq-sdk';
import { aiConfig } from '../../config/ai-config.js';
import { getPrompt } from './PromptManager.js';

const groq = new Groq({ apiKey: aiConfig.apiKey });

/**
 * Calls Groq (Llama 3.3 70B) to extract structured invoice data from raw PDF text.
 * Returns a parsed JSON object matching the invoice schema.
 */
export const extractInvoiceData = async (rawText, promptVersion = 'v1') => {
    const promptTemplate = getPrompt(promptVersion);
    const finalPrompt = promptTemplate.replace('{text}', rawText);

    const completion = await groq.chat.completions.create({
        model: aiConfig.model,
        messages: [
            {
                role: 'system',
                content:
                    'You are an expert invoice data extraction AI. Always respond with a single valid JSON object only — no markdown fences, no explanation, no extra text.',
            },
            {
                role: 'user',
                content: finalPrompt,
            },
        ],
        temperature: 0.1,        // low temp for deterministic extraction
        max_tokens: 2048,
        response_format: { type: 'json_object' }, // enforces pure JSON output
    });

    const textOutput = completion.choices[0]?.message?.content || '';
    try {
        return JSON.parse(textOutput);
    } catch (e) {
        throw new Error(`Failed to parse LLM JSON output. Raw output: ${textOutput}`);
    }
};
