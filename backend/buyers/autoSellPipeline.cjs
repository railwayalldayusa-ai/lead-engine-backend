/**
 * autoSellPipeline.cjs
 * ---------------------------------------------------------
 * Full pipeline: match → notify → sell → log revenue
 */

const matchBuyers = require("./matchEngine.cjs");
const notifyBuyer = require("./notifyBuyer.cjs");
const smsNotify = require("./smsNotify.cjs");
const sellLead = require("./sellLead.cjs");

module.exports = async function autoSell(lead) {
    const buyers = matchBuyers(lead);

    if (buyers.length === 0) {
        console.log("❌ No buyers matched this lead");
        return 0;
    }

    let revenue = 0;

    for (const b of buyers) {
        revenue += sellLead(b, lead);
        await notifyBuyer(b, lead);
        await smsNotify(b, lead);
    }

    console.log(`💵 Total revenue from lead: $${revenue}`);
    return revenue;
};
