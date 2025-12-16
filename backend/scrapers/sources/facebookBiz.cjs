/**
 * FACEBOOK BUSINESS SCRAPER (Public Pages Only)
 * ----------------------------------------------------------
 * Extracts public roofing business info without login.
 */

const axios = require("axios");

module.exports = async function facebookBiz(city, keyword = "roofing") {
    console.log(">> Facebook Business scrape:", city);

    const q = `${keyword} ${city}`;
    const url = `https://www.facebook.com/search/pages/?q=${encodeURIComponent(q)}`;

    try {
        const { data: html } = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" },
            timeout: 15000
        });

        const pages = [...html.matchAll(/"name":"(.*?)"/g)];

        return pages.slice(0, 10).map(p => ({
            source: "facebook_pages",
            city,
            name: p[1],
            url,
            scraped_at: new Date().toISOString()
        }));
    } catch (err) {
        console.log("Facebook Biz error:", err.message);
        return [];
    }
};
