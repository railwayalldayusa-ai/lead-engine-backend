/**
 * SEEKER ENGINE — MASTER ORCHESTRATOR
 * ------------------------------------------------------
 * Runs ALL seeker scrapers:
 *   - Craigslist Seekers
 *   - Premium Seekers
 *   - NextDoor
 *   - Reddit
 *   - Forum Seekers
 *   - Social Media Seekers
 *   - Google Questions
 *   - Storm Emergency Seekers
 *
 * Returns a single unified lead list.
 */

const safeRun = require("../utils/safeRun.cjs");
const rateLimit = require("../utils/rateLimiter.cjs");

// Seeker scrapers
const craigslist = require("./craigslistSeekerScraper.cjs");
const premiumSeekers = require("./premiumSeekers.cjs");
const nextdoor = require("./nextdoor.cjs");
const reddit = require("./reddit.cjs");
const forums = require("./forumScraper.cjs");
const social = require("./socialScraper.cjs");
const googleQuestions = require("./googleQuestions.cjs");
const stormEmergency = require("./stormEmergencySeekerScraper.cjs");

module.exports = async function seekerIndex(city, category) {
    console.log("?? Running seeker scrapers...");

    const combined = [];

    async function run(name, fn) {
        await rateLimit();
        const res = await safeRun(name, () => fn(city, category));
        if (res.ok && Array.isArray(res.result)) {
            combined.push(...res.result);
        }
    }

    await run("Craigslist Seekers", craigslist);
    await run("Premium Seekers", premiumSeekers);
    await run("NextDoor Seekers", nextdoor);
    await run("Reddit Seekers", reddit);
    await run("Forum Seekers", forums);
    await run("Social Media Seekers", social);
    await run("Google Questions Seekers", googleQuestions);
    await run("Storm Emergency Seekers", stormEmergency);

    console.log(`?? Total seeker leads collected: ${combined.length}`);
    return combined;
};
