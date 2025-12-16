/**
 * buyerRegister.cjs
 * ---------------------------------------------------------
 * Registers a new buyer for roofing leads.
 */

const { load, save } = require("./buyers.cjs");

module.exports = function registerBuyer(profile) {
    const buyers = load();

    const buyer = {
        id: Date.now(),
        name: profile.name,
        email: profile.email,
        phone: profile.phone || null,
        city: profile.city || "ANY",
        categories: profile.categories || ["roofing"],
        budget: profile.budget || 300,
        price_per_lead: profile.price_per_lead || 40,
        sent_leads: [] // prevent duplicate notifications
    };

    buyers.push(buyer);
    save(buyers);

    console.log("✔ Buyer registered:", buyer.email);
    return buyer;
};
