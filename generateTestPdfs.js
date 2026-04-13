import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';

const dir = path.join(process.cwd(), '../sample_invoices');
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

// PDF 1: Perfect standard layout
const doc1 = new PDFDocument();
doc1.pipe(fs.createWriteStream(path.join(dir, 'Invoice_1_Standard.pdf')));
doc1.fontSize(25).text('INVOICE', 50, 50);
doc1.fontSize(12).text('Vendor Name: Acme Corp', 50, 100);
doc1.text('Invoice Number: INV-00123');
doc1.text('Invoice Date: 2023-10-15');
doc1.text('Currency: USD');
doc1.moveDown();
doc1.text('Line Items:');
doc1.text('1. Web Hosting (1 x 150.00) = 150.00');
doc1.text('2. Domain Registration (2 x 15.00) = 30.00');
doc1.moveDown();
doc1.text('Tax Amount: 18.00');
doc1.text('Total Amount: 198.00');
doc1.end();

// PDF 2: Missing fields (No tax, missing invoice number)
const doc2 = new PDFDocument();
doc2.pipe(fs.createWriteStream(path.join(dir, 'Invoice_2_MissingData.pdf')));
doc2.fontSize(20).text('Bill form', 50, 50);
doc2.fontSize(12).text('From: Startup LLC', 50, 100);
doc2.text('Date: Oct 20th 2023');
doc2.text('Amount Due: € 500.00');
doc2.moveDown();
doc2.text('Description: Consultation Services');
doc2.text('Qty: 5 Hours');
doc2.text('Price: 100.00');
doc2.end();

// PDF 3: Math error + Weird terminology
const doc3 = new PDFDocument();
doc3.pipe(fs.createWriteStream(path.join(dir, 'Invoice_3_MathError.pdf')));
doc3.fontSize(20).text('TAX RECEIPT', 50, 50);
doc3.fontSize(12).text('Company: Global Tech Ltd');
doc3.text('Bill ID #: 999-ABC');
doc3.text('Billed On: 12-05-2023');
doc3.text('Denomination: GBP');
doc3.moveDown();
doc3.text('- Servers (Qty 10) @ 20.0 = 200.0');
doc3.text('- Keyboards (Qty 5) @ 10.0 = 50.0');
doc3.moveDown();
doc3.text('Tax: 25.0');
doc3.text('Grand Total: 500.0'); // Math error logic test! 200 + 50 + 25 = 275!
doc3.end();

console.log('Successfully generated 3 test PDFs inside the /sample_invoices folder!');
