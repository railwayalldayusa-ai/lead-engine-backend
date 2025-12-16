const stripe = require("./stripe-client.cjs");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = path.join(__dirname, "../db/leads.db");

module.exports = async function handleWebhook(req, res) {
    const sig = req.headers["stripe-signature"];
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

    let event;
    try {
        event = stripe.webhooks.constructEvent(
            req.rawBody,
            sig,
            endpointSecret
        );
    } catch (err) {
        console.error("Webhook signature failed:", err.message);
        res.status(400).send("Webhook Error");
        return;
    }

    if (event.type === "checkout.session.completed") {
        const session = event.data.object;
        const leadId = session.metadata.lead_id;

        console.log("Payment confirmed for lead", leadId);

        const db = new sqlite3.Database(DB_PATH);
        db.run(
            `
            UPDATE leads
            SET purchased = 1,
                purchased_at = datetime('now'),
                purchased_by = ?,
                locked = 1
            WHERE id = ?
            `,
            [session.customer_email, leadId],
            err => {
                if (err) {
                    console.error("DB update failed:", err.message);
                } else {
                    console.log("Lead unlocked for buyer:", session.customer_email);
                }
                db.close();
            }
        );
    }

    res.json({ received: true });
};
