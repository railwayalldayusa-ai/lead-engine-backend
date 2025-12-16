/**
 * ENV CONFIG
 * ---------------------------------------------------------------
 * Loads environment variables used across scrapers.
 */

require("dotenv").config();

module.exports = {
    GOOGLE_PLACES_API_KEY: process.env.GOOGLE_PLACES_API_KEY || "",
    FORUM_URLS: (process.env.FORUM_URLS || "").split(",").map(v => v.trim()),

    USER_AGENT:
        process.env.USER_AGENT ||
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
        "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
};
