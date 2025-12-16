/**
 * MERCHANT CIRCLE SEEKER
 * ------------------------------------------------------
 * Detects homeowner roofing requests inside
 * MerchantCircle indexed community discussion.
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function merchantCircle(city) {
    console.log("?? MerchantCircle seeker running...");

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(`${city} roof leak help site:merchantcircle.com`);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data.toLowerCase();

        if (!html.includes("roof")) return [];

        const result = [
            {
                source: "merchantcircle",
                city,
                title: "MerchantCircle Roofing Lead",
                description: html.slice(0, 2000),
                url,
                urgency: 66,
                emails: extractEmails(html),
                phones: extractPhones(html),
                scraped_at: new Date().toISOString()
            }
        ];

        console.log("? MerchantCircle seeker: 1 lead");
        return result;
    } catch {
        return [];
    }
};
