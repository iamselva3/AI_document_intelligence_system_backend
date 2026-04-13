import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const versionsPath = path.join(__dirname, '../../../prompts/versions.json');

const getDefaultPrompt = () => {
    return `Extract the following fields from the invoice text below. 
Return ONLY a valid JSON object without any markdown. 
Must strictly use this schema:
{
  "vendor_name": "string or null",
  "invoice_number": "string or null",
  "invoice_date": "YYYY-MM-DD or null",
  "currency": "string or null",
  "total_amount": number or null,
  "tax_amount": number or null,
  "line_items": [
    {
      "description": "string",
      "quantity": number,
      "unit_price": number,
      "line_total": number
    }
  ]
}
Invoice Text:
{text}`;
};

export const getPrompt = (version = 'v1') => {
    try {
        const versions = JSON.parse(fs.readFileSync(versionsPath, 'utf8'));
        const promptFile = versions[version] || versions['latest'];
        const promptPath = path.join(__dirname, '../../../prompts', promptFile);
        return fs.readFileSync(promptPath, 'utf8');
    } catch (error) {
        console.warn('Could not load specific prompt file, falling back to default:', error.message);
        return getDefaultPrompt();
    }
};
