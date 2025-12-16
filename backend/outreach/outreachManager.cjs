/**
 * outreachManager.cjs
 * ----------------------------------------------------------
 * Full outreach workflow controller:
 * 1. Get buyers
 * 2. Match buyers to lead
 * 3. Generate template
 * 4. Send via outreachSender
 */

const buyersDB = require("./buyers.cjs");
const { matchLeadToBuyers } = require("./matchEngine.cjs");
const { makeTemplate } = require("./outreachTemplates.cjs");
const { sendOutreach } = require("./outreachSender.cjs");

module.exports.processLeadOutreach = async function (lead) {
    const buyers = await buyersDB.getActiveBuyers();
    if (!buyers.length) {
        console.log("⛔ No buyers available.");
        return;
    }

    const ranked = await matchLeadToBuyers(lead, buyers);

    for (const entry of ranked) {
        const buyer = entry.buyer;
        const template = makeTemplate(lead, buyer);

        await sendOutreach(buyer, template);
    }
};
