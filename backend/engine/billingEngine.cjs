const Stripe = require("stripe");
const db = require("../db/db.cjs");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

module.exports = async function processDeliveryPayment(buyerId, leadId) {
    const count = db.query(`
        SELECT COUNT(*) AS c FROM deliveries
        WHERE buyer_id = ?
    `).get(buyerId).c;

    // First lead = FREE
    if (count === 1) {
        console.log("? First lead free for buyer", buyerId);
        return;
    }

    // Auto-charge: pay-per-lead
    const price = 1500; // $15

    const buyer = db.query("SELECT * FROM buyers WHERE id = ?").get(buyerId);

    const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        customer_email: buyer.email,
        line_items: [
            {
                price_data: {
                    currency: "usd",
                    product_data: { name: `Roofing Lead #${leadId}` },
                    unit_amount: price
                },
                quantity: 1
            }
        ],
        success_url: process.env.SUCCESS_URL,
        cancel_url: process.env.CANCEL_URL,
        metadata: { buyerId, leadId }
    });

    console.log("? Billing session created:", session.url);
    return session.url;
};
