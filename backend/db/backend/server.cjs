/**
 * backend/server.cjs
 * -------------------------------------------------
 * API Server
 */

require("dotenv").config({
  path: require("path").join(__dirname, "..", ".env")
});

const express = require("express");
const branding = require("./config/branding.cjs");

const leadsRoutes = require("./api/leads.routes.cjs");
const checkoutRoutes = require("./api/checkout.routes.cjs");
const stripeWebhook = require("./api/stripe.webhook.cjs");

const app = express();
const PORT = process.env.PORT || 5001;

// IMPORTANT: webhook must come BEFORE json()
app.use("/stripe", stripeWebhook);

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: branding.companyName,
    port: PORT,
    time: new Date().toISOString()
  });
});

app.use("/api/leads", leadsRoutes);
app.use("/api/checkout", checkoutRoutes);

app.listen(PORT, () => {
  console.log("=======================================");
  console.log(`${branding.companyName} API SERVER`);
  console.log(`PORT: ${PORT}`);
  console.log(
    "STRIPE KEY LOADED:",
    process.env.STRIPE_SECRET_KEY ? "true" : "false"
  );
  console.log("=======================================");
});

module.exports = app;
