import mongoose from 'mongoose';

const LineItemSchema = new mongoose.Schema({
    description: String,
    quantity: Number,
    unit_price: Number,
    line_total: Number
}, { _id: false });

const InvoiceSchema = new mongoose.Schema({
    documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document', required: true, unique: true },
    vendor_name: String,
    invoice_number: String,
    invoice_date: Date,
    currency: String,
    total_amount: Number,
    tax_amount: Number,
    line_items: [LineItemSchema],
    rawJson: { type: mongoose.Schema.Types.Mixed } 
}, { timestamps: true });

export default mongoose.model('Invoice', InvoiceSchema);
