const matchBuyers = require("../match/buyersMatch.cjs");
const deliverLead = require("./deliveryEngine.cjs");

module.exports = async function deliverLeadController(lead) {
    const buyers = matchBuyers(lead.zipcode || "75070"); // fallback ZIP
    if (!buyers.length) return;

    for (const buyer of buyers) {
        await deliverLead(buyer, lead);
    }
};
