import { PDFParse } from 'pdf-parse';

export const extractTextFromPDF = async (pdfBuffer) => {
    let parser;
    try {
        // pdf-parse v2: must call load() to initialise the PDF document first
        parser = new PDFParse({ data: pdfBuffer });
        await parser.load();
        const data = await parser.getText();
        return data.text || '';
    } catch (error) {
        throw new Error(`OCR parsing failed: ${error.message}`);
    } finally {
        // Always destroy the parser to free pdfjs worker resources
        if (parser) {
            try { await parser.destroy(); } catch (_) {}
        }
    }
};
