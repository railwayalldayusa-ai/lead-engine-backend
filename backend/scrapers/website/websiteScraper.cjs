/**
 * WEBSITE SCRAPER
 * ----------------------------------------------------
 * Fetches any business website, extracts:
 *   - page HTML
 *   - title
 *   - all links
 *   - emails
 *   - phones
 * Used by Google/Brave business scrapers and enrichment.
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function websiteScraper(url) {
    console.log("?? Website scrape:", url);

    try {
        const res = await axios.get(url, {
            timeout: 15000,
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data || "";
        const titleMatch = html.match(/<title>(.*?)<\/title>/i);
        const title = titleMatch ? titleMatch[1] : "No Title";

        const links = [...html.matchAll(/href="(.*?)"/gi)].map(m => m[1]);

        return {
            success: true,
            url,
            title,
            emails: extractEmails(html),
            phones: extractPhones(html),
            links,
            html
        };
    } catch (err) {
        console.log("Website error:", err.message);
        return { success: false, url, emails: [], phones: [], links: [] };
    }
};
