import { createLineItem } from '../value-objects/LineItem.js';

const normalizeDate = (dateString) => {
    if (!dateString) return null;
    const parsed = new Date(dateString);
    return isNaN(parsed) ? null : parsed;
};

export const createInvoice = (data) => {
    const total_amount = parseFloat(data.total_amount) || null;
    const tax_amount = parseFloat(data.tax_amount) || null;
    const line_items = Array.isArray(data.line_items) ? data.line_items.map(createLineItem) : [];

    const invoice = {
        vendor_name: data.vendor_name || null,
        invoice_number: data.invoice_number || null,
        invoice_date: normalizeDate(data.invoice_date),
        currency: data.currency || null,
        total_amount,
        tax_amount,
        line_items
    };

    const validate = () => {
        const errors = [];
        const required = ['vendor_name', 'invoice_number', 'invoice_date', 'total_amount'];
        required.forEach(field => {
            if (!invoice[field]) errors.push(`Missing required field: ${field}`);
        });

        if (invoice.line_items.length > 0 && invoice.total_amount !== null) {
            const sum = invoice.line_items.reduce((acc, item) => acc + item.line_total, 0);
            if (Math.abs(sum + (invoice.tax_amount || 0) - invoice.total_amount) > 1.0) {
                errors.push(`Line items sum + tax does not roughly equal total amount.`);
            }
        }
        return errors;
    };

    return { ...invoice, validate };
};
