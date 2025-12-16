/**
 * STORM EMERGENCY SEEKER SCRAPER
 * ------------------------------------------------------
 * Collects the highest-value roofing leads:
 *  - Hail reports (NOAA)
 *  - Wind damage
 *  - Emergency posts on Reddit
 *  - Tweets mentioning roof leaks, hail, storms
 */

const axios = require("axios");
const { v4: uuidv4 } = require("uuid");

module.exports = async function stormEmergencySeekers(city) {
    console.log("? Storm Emergency Seeker Starting…");

    let results = [];

    // NOAA severe weather reports
    async function scrapeNOAA() {
        try {
            const { data } = await axios.get(
                "https://www.spc.noaa.gov/climo/reports/today.json",
                { timeout: 20000 }
            );

            const hits =
                data?.reports
                    ?.filter(r => r.magnitude >= 1 || r.type === "HAIL")
                    .map(r => ({
                        id: uuidv4(),
                        source: "noaa",
                        city: r.loc,
                        state: r.st,
                        description: `${r.type} damage reported (${r.magnitude})`,
                        url: "https://www.spc.noaa.gov/climo/reports/today.html",
                        urgency: 95,
                        emails: [],
                        phones: [],
                        zipcode: null,
                        scraped_at: new Date().toISOString()
                    })) ?? [];

            return hits;
        } catch {
            return [];
        }
    }

    // Reddit emergency posts
    async function scrapeReddit() {
        try {
            const subs = ["storm", "roofing", "insurance"];
            let out = [];

            for (const sub of subs) {
                const url = `https://www.reddit.com/r/${sub}/search.json?q=roof%20leak%20OR%20hail%20damage&restrict_sr=1`;

                const res = await axios.get(url, {
                    headers: { "User-Agent": "Mozilla" },
                    timeout: 20000
                });

                const posts = res.data?.data?.children ?? [];

                posts.forEach(p => {
                    const d = p.data;
                    const text = (d.selftext || d.title || "").toLowerCase();

                    const signals = [
                        "hail",
                        "storm damage",
                        "roof leak",
                        "need roofer",
                        "tree fell",
                        "emergency"
                    ];

                    if (!signals.some(k => text.includes(k))) return;

                    out.push({
                        id: uuidv4(),
                        source: "reddit",
                        city,
                        title: d.title,
                        description: d.selftext,
                        url: "https://reddit.com" + d.permalink,
                        urgency: 90,
                        emails: [],
                        phones: [],
                        scraped_at: new Date().toISOString()
                    });
                });
            }

            return out;
        } catch {
            return [];
        }
    }

    const noaa = await scrapeNOAA();
    const reddit = await scrapeReddit();

    results.push(...noaa, ...reddit);

    console.log(`? Storm emergency leads: ${results.length}`);
    return results;
};
