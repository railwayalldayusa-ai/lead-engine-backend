/**
 * JOB SCRAPER (SEEKER LEADS)
 * Scrapes job boards and classifieds for people requesting roofing services.
 */

const { chromium } = require("playwright");

module.exports = async function jobScraper(category) {
    console.log("?? Job Board Seeker Scraper Running:", category);

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    let results = [];

    // Job-board style queries designed to find "need roofer"
    const queries = [
        `"need roofer"`,
        `"seeking roofer"`,
        `"roof repair needed"`,
        `"hail damage roof repair"`,
        `"roof estimate needed"`,
        `"storm damage roof"`,
        `"insurance roof claim help"`,
        `"roofer wanted"`
    ];

    try {
        for (const q of queries) {
            const url = `https://www.google.com/search?q=${encodeURIComponent(q + " site:craigslist.org OR site:indeed.com OR site:thumbtack.com")}`;
            
            await page.goto(url, { timeout: 60000, waitUntil: "domcontentloaded" });

            const jobLinks = await page.$$eval("a", anchors =>
                anchors
                    .map(a => a.href)
                    .filter(h =>
                        h.includes("craigslist.org") ||
                        h.includes("indeed.com") ||
                        h.includes("thumbtack.com") ||
                        h.includes("taskrabbit") ||
                        h.includes("classified") ||
                        h.includes("gig") ||
                        h.includes("job")
                    )
            );

            for (const link of jobLinks) {
                results.push({
                    source: "job-board",
                    url: link,
                    title: `Job/Request: ${q}`,
                    keyword: q,
                    description: `Potential roof job request scraped for keyword: ${q}`,
                    scraped_at: new Date().toISOString()
                });
            }
        }
    } catch (err) {
        console.error("? Job Scraper Error:", err.message);
    } finally {
        await browser.close();
    }

    console.log(`? Job scraper found ${results.length} seeker job leads`);
    return results;
};
