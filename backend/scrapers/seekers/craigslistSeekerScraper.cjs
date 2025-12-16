/**
 * CRAIGSLIST SEEKER SCRAPER — FIXED VERSION
 * ---------------------------------------------
 * Works ONLY with REAL Craigslist metro domains.
 */

const { chromium } = require("playwright");
const cityList = require("../cityList.cjs");

// Mapping of real Craigslist metro sites
const CRAIGS_MAP = {
    "Dallas TX": "dallas",
    "Plano TX": "dallas",
    "McKinney TX": "dallas",
    "Frisco TX": "dallas",
    "Allen TX": "dallas",
    "Prosper TX": "dallas",
    "Carrollton TX": "dallas",
    "Lewisville TX": "dallas",
    "The Colony TX": "dallas",
    "Little Elm TX": "dallas",
    "Richardson TX": "dallas",
    "Garland TX": "dallas",
    "Mesquite TX": "dallas",
    "Irving TX": "dallas",
    "Coppell TX": "dallas",
    "Flower Mound TX": "dallas",
    "Southlake TX": "dallas",
    "Keller TX": "dallas",

    "Fort Worth TX": "fortworth",
    "Arlington TX": "fortworth",
    "Hurst TX": "fortworth",
    "Euless TX": "fortworth",
    "Bedford TX": "fortworth"
};

module.exports = async function craigslistSeekerScraper(serviceKeyword = "roof") {
    console.log("?? Craigslist Seeker Scraper Starting…");

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    let collected = [];

    const NEED_KEYWORDS = [
        "need a roofer",
        "need roof repair",
        "roof leak",
        "leak",
        "water coming",
        "hail",
        "urgent",
        "repair my roof",
        "estimate",
        "quotes",
        "insurance claim"
    ];

    for (const city of cityList) {
        const slug = CRAIGS_MAP[city];

        if (!slug) {
            console.log(`? No Craigslist region for: ${city}`);
            continue;
        }

        const url =
            `https://${slug}.craigslist.org/search/sss?query=${encodeURIComponent(serviceKeyword)}`;

        console.log(`?? Searching: ${city} -> ${slug}`);

        try {
            await page.goto(url, { timeout: 45000, waitUntil: "domcontentloaded" });

            const posts = await page.$$eval(".result-row", rows =>
                rows.map(r => {
                    const title = r.querySelector(".result-title")?.innerText ?? "";
                    const url = r.querySelector(".result-title")?.href ?? "";
                    const desc = r.innerText.toLowerCase();

                    return { title, url, desc };
                })
            );

            const matches = posts.filter(p => {
                const needed = NEED_KEYWORDS.some(k => p.desc.includes(k));

                const avoid =
                    p.desc.includes("we offer") ||
                    p.desc.includes("licensed roofer") ||
                    p.desc.includes("roofing services") ||
                    p.desc.includes("handyman available");

                return needed && !avoid;
            });

            matches.forEach(m =>
                collected.push({
                    source: "craigslist",
                    city,
                    title: m.title,
                    url: m.url,
                    description: m.desc,
                    keyword: serviceKeyword,
                    scraped_at: new Date().toISOString()
                })
            );

            console.log(`? ${city}: ${matches.length} seeker leads`);

        } catch (err) {
            console.log(`? Error in ${city}:`, err.message);
        }
    }

    await browser.close();
    console.log(`?? Craigslist Seeker Leads Found: ${collected.length}`);
    return collected;
};
