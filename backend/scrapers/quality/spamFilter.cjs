/**
 * SPAM FILTER
 * ---------------------------------------------------------
 * Blocks content that is clearly not real leads or junk data.
 */

module.exports = function isSpam(text) {
    if (!text) return true;

    const bad = [
        "available now",
        "for sale",
        "promo",
        "discount",
        "buy my",
        "spam",
        "bot",
        "work from home",
        "seo service",
        "marketing agency",
        "porn",
        "gamble",
        "crypto",
        "viagra",
        "loan service"
    ];

    for (const word of bad) {
        if (text.includes(word)) return true;
    }

    // craigslist repost junk
    if (text.includes("repost") && text.includes("flagged")) return true;

    return false;
};
