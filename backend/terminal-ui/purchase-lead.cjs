const { exec } = require("child_process");
const createCheckoutSession = require("../payments/create-checkout-session.cjs");

module.exports = async function purchaseLead(lead) {
    const buyerEmail = process.env.BUYER_EMAIL;
    if (!buyerEmail) {
        console.error("BUYER_EMAIL not set");
        return;
    }

    try {
        const url = await createCheckoutSession(lead.id, buyerEmail);
        exec(`start "" "${url}"`);
    } catch (err) {
        console.error("Purchase failed:", err.message);
    }
};
