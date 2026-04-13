export const createLineItem = ({ description = 'Unknown Item', quantity = 0, unit_price = 0, line_total } = {}) => {
    const qty = parseFloat(quantity) || 0;
    const price = parseFloat(unit_price) || 0;
    
    return {
        description,
        quantity: qty,
        unit_price: price,
        line_total: parseFloat(line_total) || (qty * price)
    };
};
