export const calculateConfidence = (invoiceEntity, validationErrors) => {
    let score = 100;
    
    score -= (validationErrors.length * 15);
    
    if (!invoiceEntity.vendor_name) score -= 10;
    if (!invoiceEntity.invoice_number) score -= 10;
    if (!invoiceEntity.total_amount) score -= 20;

    if (score < 0) score = 0;
    if (score > 100) score = 100;

    return score;
};
