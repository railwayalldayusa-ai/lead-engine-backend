/**
 * SEEKER ENGINE — MASTER CONTROLLER
 * -------------------------------------------------------------
 * Runs each seeker scraper and aggregates results.
 * Returns ONLY fully processed, real homeowner need signals.
 */

const safeRun = require("./utils/safeRun.cjs");
const rateLimit = require("./utils/rateLimiter.cjs");

// REAL seeker scrapers
const craigslist = require("./seekers/craigslistSeekerScraper.cjs");
const premiumSeekers = require("./seekers/premiumSeekers.cjs");
const nextdoor = require("./seekers/nextdoor.cjs");
const reddit = require("./seekers/reddit.cjs");
const forums = require("./seekers/forumScraper.cjs");
const social = require("./seekers/socialScraper.cjs");
const googleQuestions = require("./seekers/googleQuestions.cjs");
const stormEmergency = require("./seekers/stormEmergencySeekerScraper.cjs");

module.exports = async function seekerIndex(city, category) {
    console.log("?? Running seeker scrapers for:", city, category);

    const combined = [];

    async function run(name, fn) {
        await rateLimit();
        const result = await safeRun(name, () => fn(city, category));
        if (result.ok && Array.isArray(result.result)) {
            combined.push(...result.result);
        }
    }

    await run("Craigslist Seekers", craigslist);
    await run("Premium Seekers", premiumSeekers);
    await run("NextDoor Seekers", nextdoor);
    await run("Reddit Seekers", reddit);
    await run("Forum Seekers", forums);
    await run("Social Seekers", social);
    await run("Google Questions Seekers", googleQuestions);
    await run("Storm Emergency Seekers", stormEmergency);

    console.log(`?? TOTAL SEEKER LEADS: ${combined.length}`);
    return combined;
};
