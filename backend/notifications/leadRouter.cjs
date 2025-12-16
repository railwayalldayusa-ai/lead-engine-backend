/**
 * leadRouter.cjs
 * ---------------------------------------------------------
 * Routes NEW leads to the correct buyers.
 * - Filters by city & category
 * - Checks buyer budget
 * - Prevents duplicate sends
 */

const { load: loadBuyers } = require("../buyers/buyers.cjs");
const sendEmail = require("./emailService.cjs");

const SENT_MEMORY = {}; // Prevent duplicate notifications

module.exports = async function routeLead(lead) {
    const buyers = loadBuyers();

    if (!buyers || buyers.length === 0) {
        console.log("⚠ No buyers registered.");
        return;
    }

    const city = (lead.address || "").toLowerCase();

    // Filter buyers who match the lead
    const matchingBuyers = buyers.filter(b => {
        const matchCity = city.includes((b.city || "").toLowerCase());
        const matchCategory = b.categories.includes(lead.category);
        return matchCity && matchCategory;
    });

    if (matchingBuyers.length === 0) {
        console.log("⚠ No matching buyers for:", lead.address);
        return;
    }

    for (const buyer of matchingBuyers) {
        const key = `${buyer.id}_${lead.business_name}`;

        // Skip if already sent
        if (SENT_MEMORY[key]) {
            continue;
        }

        // Check budget
        if (buyer.budget < buyer.price_per_lead) {
            console.log(`⛔ Buyer ${buyer.email} out of budget.`);
            continue;
        }

        // Send alert email
        const ok = await sendEmail(buyer, lead);

        if (ok) {
            SENT_MEMORY[key] = true;
            buyer.budget -= buyer.price_per_lead;
            console.log(`💸 Buyer charged: ${buyer.price_per_lead}. Remaining: ${buyer.budget}`);
        }
    }
};
