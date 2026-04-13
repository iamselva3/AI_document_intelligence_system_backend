const formatDate = () => new Date().toISOString();

export const infoLog = (msg) => console.log(`[INFO] ${formatDate()} - ${msg}`);
export const warnLog = (msg) => console.warn(`[WARN] ${formatDate()} - ${msg}`);
export const errorLog = (msg) => console.error(`[ERROR] ${formatDate()} - ${msg}`);
