const express = require("express");
const bodyParser = require("body-parser");
const handleWebhook = require("../payments/webhook.cjs");

const app = express();

/**
 * Stripe requires raw body for signature verification
 */
app.post(
    "/stripe/webhook",
    bodyParser.raw({ type: "application/json" }),
    (req, res) => {
        req.rawBody = req.body;
        handleWebhook(req, res);
    }
);

const PORT = process.env.WEBHOOK_PORT || 4242;

app.listen(PORT, () => {
    console.log("Stripe webhook listening on port", PORT);
});
