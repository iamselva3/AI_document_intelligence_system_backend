import { extractInvoiceData } from '../infrastructure/ai/LLMService.js';
import { aiConfig } from '../config/ai-config.js';

export const processInvoiceExtraction = async (rawText, overridePromptVersion = 'latest') => {
    const extractedJson = await extractInvoiceData(rawText, overridePromptVersion);
    return {
        extractedJson,
        extractionMethod: aiConfig.model
    };
};
