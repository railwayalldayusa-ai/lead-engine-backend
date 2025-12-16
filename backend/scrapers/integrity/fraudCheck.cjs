/**
 * FRAUD CHECK
 * -------------------------------------------------------
 * Flags questionable or bot-generated leads.
 */

module.exports = function fraudCheck(lead) {
    const t = lead.description?.toLowerCase() || "";

    const redFlags = [
        "crypto",
        "investment",
        "work from home",
        "loan",
        "credit repair",
        "make money fast"
    ];

    return !redFlags.some(f => t.includes(f));
};
