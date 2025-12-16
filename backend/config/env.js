require("dotenv").config();

function requireEnv(name) {
    const value = process.env[name];
    if (!value) {
        console.error(`[ENV ERROR] Missing environment variable: ${name}`);
        process.exit(1);
    }
    return value;
}

module.exports = {
    PORT: process.env.PORT || 5001,

    GOOGLE_PLACES_API_KEY: requireEnv("GOOGLE_PLACES_API_KEY"),
    BRAVE_SEARCH_API_KEY: requireEnv("BRAVE_SEARCH_API_KEY"),
    HUNTER_API_KEY: requireEnv("HUNTER_API_KEY"),

    FORUM_URLS: process.env.FORUM_URLS || "",

    PROXY_LIST: process.env.PROXY_LIST
        ? process.env.PROXY_LIST.split(",").map(x => x.trim()).filter(Boolean)
        : []
};
