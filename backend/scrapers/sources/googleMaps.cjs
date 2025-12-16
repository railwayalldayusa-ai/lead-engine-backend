/**
 * googleMaps.cjs
 * ---------------------------------------------------------
 * Real Google Maps scraper using Playwright.
 */

const launchBrowser = require("../engine/playwrightEngine.cjs");

module.exports = async function googleMapsScraper(city, keyword = "roofer") {
    const query = `${keyword} in ${city}`.trim();

    const url =
        "https://www.google.com/maps/search/" +
        encodeURIComponent(query);

    console.log("🌍 Google Maps:", query);

    const { browser, context } = await launchBrowser();
    const page = await context.newPage();

    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20000 });

    await page.waitForTimeout(3000);

    const results = await page.$$eval(".Nv2PK", items =>
        items.map(el => {
            const name =
                el.querySelector(".qBF1Pd")?.innerText || "";
            const rating =
                parseFloat(el.querySelector(".MW4etd")?.innerText || 0);
            const reviews =
                parseInt(
                    el.querySelector(".UY7F9")?.innerText.replace(/\D/g, "") || 0
                );
            const category =
                el.querySelector(".W4Efsd")?.innerText || "";
            const address =
                el.querySelector(".rllt__details div:nth-child(3)")?.innerText ||
                "";
            const website =
                el.querySelector("a[aria-label*='Website']")?.href || "";
            const phone =
                el.querySelector("button[data-tooltip*='Call']")?.innerText ||
                "";

            return {
                business_name: name,
                rating,
                review_count: reviews,
                category,
                address,
                website,
                phone,
                source: "google_maps"
            };
        })
    );

    await browser.close();
    return results;
};
