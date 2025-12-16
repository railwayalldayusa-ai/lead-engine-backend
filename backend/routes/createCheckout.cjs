const express = require("express");
const router = express.Router();
const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const prices = require("../config/prices.cjs");

// BUY-LEAD CHECKOUT
router.post("/lead", async (req, res) => {
  try {
    const { leadId } = req.body;

    if (!leadId) {
      return res.status(400).json({ error: "Missing leadId" });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Roofing Lead #${leadId}`,
            },
            unit_amount: prices.LEAD_PRICE,
          },
          quantity: 1,
        },
      ],
      success_url: process.env.SUCCESS_URL,
      cancel_url: process.env.CANCEL_URL,
      metadata: { leadId },
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("CHECKOUT ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
