// Note: Primary normalization occurs actively on the Domain Invoice.js model. 
// Can be used for string sanitization mapping
module.exports = {
   cleanString: (str) => typeof str === 'string' ? str.trim().replace(/\s+/g, ' ') : str
};
