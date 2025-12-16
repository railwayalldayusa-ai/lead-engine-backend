/**
 * STORM EMERGENCY SEEKER SCRAPER
 * ------------------------------------------------------------
 * High-value emergency leads:
 *   - Hail / wind damage (NOAA)
 *   - Tree fall / structural damage
 *   - Active roof leaks from storms
 *   - Insurance-related posts
 *   - Storm emergency requests from social sites
 *
 * Zero-cost scrapers: NOAA + Reddit + Nitter
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

// Use built-in crypto (no uuid ESM issue)
const { randomUUID } = require("crypto");

// ------------------------------------------------------------
// 1. NOAA Storm Event Scraper
// ------------------------------------------------------------
async function fetchNOAA() {
    console.log("?? NOAA storm reports...");

    const url = "https://www.spc.noaa.gov/climo/reports/today.json";

    try {
        const { data } = await axios.get(url, { timeout: 20000 });

        if (!data || !data.reports) return [];

        const leads = data.reports
            .filter(r => r.magnitude >= 1 || r.type === "HAIL")
            .map(r => ({
                id: randomUUID(),
                source: "noaa",
                city: r.loc ?? "",
                state: r.st ?? "",
                title: `${r.type} damage (${r.magnitude})`,
                description: `${r.type} damage reported (${r.magnitude})`,
                url: "https://www.spc.noaa.gov/climo/reports/today.html",
                urgency: 90,
                emails: [],
                phones: [],
                zipcode: null,
                scraped_at: new Date().toISOString()
            }));

        console.log(`?? NOAA events: ${leads.length}`);
        return leads;
    } catch (err) {
        console.log("? NOAA error:", err.message);
        return [];
    }
}

// ------------------------------------------------------------
// 2. Reddit Storm Damage Posts
// ------------------------------------------------------------
async function fetchReddit() {
    console.log("?? Reddit storm seeker...");

    const subs = ["roofing", "homeowners", "insurance", "storm", "Dallas"];

    const NEED_SIGNS = [
        "roof leak",
        "tree fell",
        "hail damage",
        "need roofer",
        "insurance claim",
        "water coming",
        "storm destroyed",
        "wind ripped",
        "leak in ceiling"
    ];

    let all = [];

    for (const sub of subs) {
        const url = `https://www.reddit.com/r/${sub}/search.json?q=roof%20OR%20leak%20OR%20hail%20damage&restrict_sr=1`;

        try {
            const { data } = await axios.get(url, {
                headers: { "User-Agent": "Mozilla" }
            });

            const posts = data?.data?.children ?? [];

            for (const p of posts) {
                const t = p.data.title?.toLowerCase() ?? "";
                const b = p.data.selftext?.toLowerCase() ?? "";

                const hit = NEED_SIGNS.some(k => t.includes(k) || b.includes(k));
                if (!hit) continue;

                all.push({
                    id: randomUUID(),
                    source: "reddit",
                    city: p.data.subreddit,
                    title: p.data.title,
                    description: p.data.selftext,
                    url: "https://reddit.com" + p.data.permalink,
                    urgency: 85,
                    emails: extractEmails(b),
                    phones: extractPhones(b),
                    zipcode: null,
                    scraped_at: new Date().toISOString()
                });
            }
        } catch (err) {
            console.log("? Reddit error:", err.message);
        }
    }

    console.log(`?? Reddit storm leads: ${all.length}`);
    return all;
}

// ------------------------------------------------------------
// 3. Twitter/X Storm Mentions (via Nitter mirror)
// ------------------------------------------------------------
async function fetchTwitter() {
    console.log("?? Twitter storm seeker...");

    const url =
        "https://nitter.net/search?f=tweets&q=%22roof+leak%22+OR+%22hail+damage%22+OR+%22tree+fell+on+house%22";

    try {
        const { data } = await axios.get(url, {
            headers: { "User-Agent": "Mozilla" }
        });

        const leads = [];
        const regex = /<span class="tweet-content[^>]*>([\s\S]*?)<\/span>/g;

        let hit;
        while ((hit = regex.exec(data)) !== null) {
            const text = hit[1].replace(/<.*?>/g, "").toLowerCase();

            const keywords = [
                "roof leak",
                "hail damage",
                "tree fell",
                "water coming in",
                "storm damage",
                "roof ripped",
                "need roofer"
            ];

            const match = keywords.some(k => text.includes(k));
            if (!match) continue;

            leads.push({
                id: randomUUID(),
                source: "twitter",
                city: "unknown",
                title: text.slice(0, 120),
                description: text,
                url,
                urgency: 80,
                emails: extractEmails(text),
                phones: extractPhones(text),
                zipcode: null,
                scraped_at: new Date().toISOString()
            });
        }

        console.log(`?? Twitter storm hits: ${leads.length}`);
        return leads;
    } catch (err) {
        console.log("? Twitter scrape error:", err.message);
        return [];
    }
}

// ------------------------------------------------------------
// COMBINED EXPORT
// ------------------------------------------------------------
module.exports = async function seekers_stormEmergency(city, category = "roofing") {
    console.log("??  Storm Emergency Seeker — START");

    const noaa = await fetchNOAA();
    const reddit = await fetchReddit();
    const twitter = await fetchTwitter();

    const all = [...noaa, ...reddit, ...twitter];

    console.log(`??  TOTAL storm emergency leads: ${all.length}`);
    return all;
};
