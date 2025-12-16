/**
 * HIGH-LEVEL PLAYWRIGHT SCRAPER
 * --------------------------------------------------------
 * Wraps playwrightEngine, navigates to a URL, returns:
 *  - HTML
 *  - title
 *  - extracted emails
 *  - extracted phones
 *  - unique hyperlinks
 */

const engine = require("./playwrightEngine.cjs");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function playwrightScraper(url) {
    let browser = null;

    try {
        browser = await engine.launchBrowser();
        if (!browser) throw new Error("Browser failed to launch");

        const page = await engine.newPage(browser);
        if (!page) throw new Error("Page failed to initialize");

        const ok = await engine.navigate(page, url);
        if (!ok) throw new Error("Navigation failed");

        const data = await engine.extractData(page);

        return {
            success: true,
            url,
            title: data.title || "",
            html: data.html || "",
            emails: extractEmails(data.html || ""),
            phones: extractPhones(data.html || ""),
            links: data.links || []
        };

    } catch (err) {
        console.error("PlaywrightScraper Error:", err.message);

        return {
            success: false,
            url,
            title: "",
            html: "",
            emails: [],
            phones: [],
            links: []
        };

    } finally {
        if (browser) await browser.close();
    }
};
