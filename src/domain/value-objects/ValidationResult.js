export const createValidationResult = (isValid, errors = [], confidenceScore = 100) => {
    return {
        isValid,
        errors,
        confidenceScore
    };
};
