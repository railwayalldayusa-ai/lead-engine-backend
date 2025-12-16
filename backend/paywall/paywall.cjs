const express = require("express");
const router = express.Router();
const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const db = require("../db/db.cjs");

router.get("/buy", async (req, res) => {
    const { leadId, buyerId } = req.query;

    if (!leadId || !buyerId) return res.status(400).send("Missing data");

    const session = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items: [{
            price_data: {
                currency: "usd",
                product_data: { name: `Roofing Lead #${leadId}` },
                unit_amount: 1500
            },
            quantity: 1
        }],
        metadata: { leadId, buyerId },
        success_url: process.env.SUCCESS_URL,
        cancel_url: process.env.CANCEL_URL
    });

    res.redirect(session.url);
});

module.exports = router;
