/**
 * hailMapScraper.cjs
 * -------------------------------------------------------------------
 * Scrapes hail data from two sources:
 * 1. Interactive hail maps (hailtrace.com style)
 * 2. NOAA Storm Events (hail reports)
 */

const fetch = require("node-fetch");
const cheerio = require("cheerio");

module.exports = async function hailMapScraper(city = "Dallas", state = "TX") {
    const results = [];

    try {
        // SOURCE 1 — GENERAL HAIL MAP SCRAPE
        const url1 = `https://www.interactivehailmaps.com/local-hail-map/${city.replace(/ /g, "-")}-${state}/`;

        let html = "";
        try {
            const res = await fetch(url1, { headers: { "User-Agent": "Mozilla/5.0" } });
            html = await res.text();
        } catch (e) {
            console.log("⚠ Hail Map #1 failed:", e.message);
        }

        if (html) {
            const $ = cheerio.load(html);
            $("div.hail-size").each((i, el) => {
                results.push({
                    source: "hailmap",
                    size: $(el).text().trim(),
                    city,
                    state
                });
            });
        }

        // SOURCE 2 — NOAA HAIL EVENTS
        const url2 = `https://www.ncdc.noaa.gov/stormevents/listevents.jsp?location=${city}%2C+${state}&eventType=Hail`;

        try {
            const res2 = await fetch(url2, { headers: { "User-Agent": "Mozilla/5.0" } });
            const html2 = await res2.text();
            const $2 = cheerio.load(html2);

            $2("tr").each((i, tr) => {
                const tds = $2(tr).find("td");
                if (tds.length >= 5) {
                    const size = $2(tds[4]).text().trim();
                    if (size) {
                        results.push({
                            source: "noaa_hail",
                            size,
                            city,
                            state
                        });
                    }
                }
            });
        } catch (e) {
            console.log("⚠ NOAA hail scrape failed:", e.message);
        }

        return results;

    } catch (err) {
        console.log("❌ HAIL SCRAPER ERROR:", err.message);
        return [];
    }
};
