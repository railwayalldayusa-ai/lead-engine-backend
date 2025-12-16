require("dotenv").config();

module.exports = {
    GOOGLE_PLACES_API_KEY: process.env.GOOGLE_PLACES_API_KEY || "",
    FORUM_URLS: (process.env.FORUM_URLS || "").split(",").map(a => a.trim()).filter(a => a.length > 0)
};
