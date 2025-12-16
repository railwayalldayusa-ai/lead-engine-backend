/**
 * phoneNormalize.cjs
 * -----------------------------------------------------
 * Standardizes all phone numbers to E.164 format.
 */

module.exports.normalizePhone = function (phone) {
    if (!phone) return "";

    let cleaned = phone.replace(/[^0-9]/g, "");

    if (cleaned.length === 10) return `+1${cleaned}`;
    if (cleaned.length === 11 && cleaned.startsWith("1")) return `+${cleaned}`;

    return phone;
};
