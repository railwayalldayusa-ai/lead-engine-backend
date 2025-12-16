/**
 * sellLead.cjs
 * ---------------------------------------------------------
 * Processes billing logic for each buyer.
 */

module.exports = function sellLead(buyer, lead) {
    const earned = buyer.price_per_lead || 35;
    console.log(`💰 Lead sold to ${buyer.email} for $${earned}`);

    return earned;
};
