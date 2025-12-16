/**
 * stormMaster.cjs
 * Full automation: detection, AI enrichment, buyer matching, outreach.
 */

const db = require("../db/database.cjs");
const { sendOutreach } = require("../outreach/outreachSender.cjs");
const ai = require("../ai/aiEnricher.cjs");
const match = require("./stormMatcher.cjs");
const seekers = require("./stormSeekers.cjs");

module.exports.runStormEngine = async function () {
    console.log("🌪  Running Storm Engine…");

    const raw = await seekers.collectStormLeads();
    console.log("Found raw leads:", raw.length);

    for (const lead of raw) {
        const enriched = await ai.enrichLead(lead);
        const buyers = await match.matchBuyers(enriched);

        for (const b of buyers) {
            await sendOutreach(b, {
                email_subject: `Roofing Lead: ${enriched.city} — Storm Damage`,
                email_body: `<p>New storm lead:<br><b>${enriched.description}</b></p>`
            });
        }
    }

    console.log("🌪 Storm Engine Completed.");
};
