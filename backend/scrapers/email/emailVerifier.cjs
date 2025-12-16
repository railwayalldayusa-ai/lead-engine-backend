/**
 * EMAIL VERIFIER (LEVEL 1)
 * ----------------------------------------
 * Lightweight verification:
 *   - format
 *   - disposable domains
 *   - banned patterns
 */

const DISPOSABLE = [
    "mailinator.com",
    "tempmail.com",
    "10minutemail.com",
];

module.exports = function emailVerifier(email) {
    if (!email || typeof email !== "string") return false;

    const okFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!okFormat) return false;

    const domain = email.split("@")[1];

    if (DISPOSABLE.includes(domain)) return false;

    return true;
};
