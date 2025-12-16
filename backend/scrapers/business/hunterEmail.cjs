/**
 * HUNTER.IO DOMAIN EMAIL SCRAPER
 * -------------------------------------------------------
 * Given a website, attempts to extract business emails.
 */

const axios = require("axios");
const { normalizeBusiness } = require("./service.cjs");

module.exports = async function hunterEmailScraper(website, city) {
    const apiKey = process.env.HUNTER_API_KEY;
    if (!apiKey || !website) return [];

    const domain = website.replace(/^https?:\/\//, "").split("/")[0];

    const url = `https://api.hunter.io/v2/domain-search?domain=${domain}&api_key=${apiKey}`;

    console.log("[HUNTER] Fetching:", url);

    try {
        const res = await axios.get(url);
        const emails = res.data?.data?.emails || [];

        return emails.map(e => normalizeBusiness({
            source: "hunter",
            email: e.value,
            website,
            city
        }));

    } catch (err) {
        console.error("[HUNTER] Error:", err.message);
        return [];
    }
};
