/**
 * STORM EMERGENCY SEEKER SCRAPER
 * ------------------------------------------------------
 * Highest value leads:
 *  - hail damage
 *  - roof leaks
 *  - tree fall
 *  - urgent storm repair
 *  - insurance claim activity
 *
 * Sources:
 *  1. NOAA SPC storm report feed
 *  2. Reddit emergency homeowner posts
 *  3. Twitter/X storm-leak phrases (via Nitter mirror)
 */

const axios = require("axios");

// Fix for UUID ESM
async function getUUID() {
    const { v4 } = await import("uuid");
    return v4();
}

module.exports = async function stormEmergencySeekerScraper(city = "") {
    console.log("? Storm Emergency Seeker Scan Starting…");

    let leads = [];

    // --------------------------------------------
    // 1. NOAA STORM REPORTS FOR HAIL/WIND EVENTS
    // --------------------------------------------
    async function fetchNOAA() {
        try {
            const url = "https://www.spc.noaa.gov/climo/reports/today.json";

            const { data } = await axios.get(url, { timeout: 20000 });

            if (!data?.reports) return [];

            const hits = [];

            for (const r of data.reports) {
                if (r.magnitude >= 1 || r.type === "HAIL") {
                    hits.push({
                        id: await getUUID(),
                        source: "noaa",
                        city: r.loc ?? "",
                        state: r.st ?? "",
                        description: `${r.type} event magnitude: ${r.magnitude}`,
                        url: "https://www.spc.noaa.gov/climo/reports/today.html",
                        keyword: "storm damage",
                        urgency: 95,
                        scraped_at: new Date().toISOString()
                    });
                }
            }

            console.log(`?? NOAA storm events: ${hits.length}`);
            return hits;
        } catch (err) {
            console.log("NOAA error:", err.message);
            return [];
        }
    }

    // --------------------------------------------
    // 2. REDDIT — EMERGENCY ROOF LEAK POSTS
    // --------------------------------------------
    async function fetchReddit() {
        try {
            const subs = ["roofing", "homeowners", "insurance", "storm", "Dallas"];
            const matches = [];

            for (const sub of subs) {
                const url = `https://www.reddit.com/r/${sub}/search.json?q=roof+leak+OR+hail+damage+OR+storm&restrict_sr=1`;

                const { data } = await axios.get(url, {
                    headers: { "User-Agent": "Mozilla" }
                });

                const posts = data?.data?.children ?? [];

                for (const p of posts) {
                    const post = p.data;
                    const txt = (post.selftext + " " + post.title).toLowerCase();

                    const EMERGENCY_SIGNS = [
                        "roof leak",
                        "water coming",
                        "hail damage",
                        "tree fell",
                        "need roofer",
                        "emergency repair",
                        "insurance claim"
                    ];

                    if (!EMERGENCY_SIGNS.some(k => txt.includes(k))) continue;

                    matches.push({
                        id: await getUUID(),
                        source: "reddit",
                        city: post.subreddit,
                        title: post.title,
                        description: post.selftext,
                        url: "https://reddit.com" + post.permalink,
                        keyword: "storm emergency",
                        urgency: 85,
                        scraped_at: new Date().toISOString()
                    });
                }
            }

            console.log(`?? Reddit storm-emergency posts: ${matches.length}`);
            return matches;
        } catch (err) {
            console.log("Reddit error:", err.message);
            return [];
        }
    }

    // --------------------------------------------
    // 3. TWITTER/X (NO API — NITTER FRONTEND)
    // --------------------------------------------
    async function fetchTwitter() {
        try {
            const url =
                "https://nitter.net/search?f=tweets&q=" +
                encodeURIComponent(
                    `"roof leak" OR "hail damage" OR "tree fell on my house" OR "need roofer"`
                );

            const { data } = await axios.get(url, {
                headers: { "User-Agent": "Mozilla" }
            });

            const regex = /<span class="tweet-content[^>]*>([\s\S]*?)<\/span>/g;
            const found = [];
            let match;

            while ((match = regex.exec(data)) !== null) {
                const text = match[1].replace(/<.*?>/g, "");

                if (text.length < 20) continue;

                found.push({
                    id: await getUUID(),
                    source: "twitter",
                    city,
                    title: text.slice(0, 120),
                    description: text,
                    url,
                    keyword: "storm emergency",
                    urgency: 70,
                    scraped_at: new Date().toISOString()
                });
            }

            console.log(`?? Twitter storm-leak mentions: ${found.length}`);
            return found;
        } catch (err) {
            console.log("Twitter error:", err.message);
            return [];
        }
    }

    // --------------------------------------------
    // RUN ALL SOURCES
    // --------------------------------------------
    const noaa = await fetchNOAA();
    const reddit = await fetchReddit();
    const twitter = await fetchTwitter();

    leads = [...noaa, ...reddit, ...twitter];

    console.log(`?? TOTAL STORM EMERGENCY LEADS: ${leads.length}`);
    return leads;
};
