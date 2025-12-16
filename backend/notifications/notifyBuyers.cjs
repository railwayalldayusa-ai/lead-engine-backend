/**
 * notifyBuyers.cjs
 * ---------------------------------------------------------
 * Sends notifications when new leads match buyer filters.
 */

const { load } = require("./buyers.cjs");
const sendEmail = require("./emailService.cjs");

module.exports = async function notifyBuyers(lead) {
    const buyers = load();

    if (!buyers.length) {
        console.log("⚠ No buyers registered.");
        return;
    }

    for (const buyer of buyers) {
        const matchCategory =
            (buyer.categories || []).includes(lead.category.toLowerCase());

        if (!matchCategory) continue;

        console.log(`📨 Notifying buyer: ${buyer.email}`);

        await sendEmail(buyer, lead);
    }
};
