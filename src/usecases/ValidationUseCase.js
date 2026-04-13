import { createInvoice } from '../domain/entities/Invoice.js';
import { createValidationResult } from '../domain/value-objects/ValidationResult.js';
import { calculateConfidence } from '../utils/confidenceCalculator.js';

export const validateExtractedData = (rawJsonObj) => {
    const invoiceEntity = createInvoice(rawJsonObj);
    const errors = invoiceEntity.validate();
    const confidenceScore = calculateConfidence(invoiceEntity, errors);
    const isValid = errors.length === 0;

    // Destructure validate closure out so we don't accidentally serialize it to DB 
    const { validate, ...cleanInvoice } = invoiceEntity;

    return {
        invoice: cleanInvoice,
        validationResult: createValidationResult(isValid, errors, confidenceScore)
    };
};
