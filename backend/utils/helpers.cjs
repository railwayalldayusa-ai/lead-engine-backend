const cleanText = (text = "") =>
    String(text)
        .replace(/\s+/g, " ")
        .replace(/[\t\n\r]+/g, " ")
        .trim();

const safeGet = (obj, path, fallback = "") => {
    try {
        return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj) ?? fallback;
    } catch {
        return fallback;
    }
};

const normalizePhone = (str = "") => {
    const digits = str.replace(/\D/g, "");
    if (digits.length === 10)
        return `(${digits.slice(0,3)}) ${digits.slice(3,6)}-${digits.slice(6)}`;
    return str;
};

module.exports = {
    cleanText,
    safeGet,
    normalizePhone
};
