/**
 * backend/server.cjs
 * ------------------------------------------------
 * Stripe-safe server (FINAL)
 */

require("dotenv").config({
  path: require("path").join(__dirname, "..", ".env")
});

const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5001;

const db = new sqlite3.Database(
  path.join(__dirname, "db", "leads.db")
);

/* ======================================================
   STRIPE WEBHOOK — MUST COME FIRST (RAW BODY)
   ====================================================== */

app.use(
  "/stripe",
  express.raw({ type: "application/json" }),
  require("./api/stripe.webhook.cjs")
);

/* ======================================================
   NORMAL MIDDLEWARE (AFTER WEBHOOK)
   ====================================================== */

app.use(cors());
app.use(express.json());

/* ======================================================
   HEALTH
   ====================================================== */

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    port: PORT,
    time: new Date().toISOString()
  });
});

/* ======================================================
   API ROUTES
   ====================================================== */

app.use("/api/leads", require("./api/leads.routes.cjs"));
app.use("/api/checkout", require("./api/checkout.routes.cjs"));
app.use("/api/bundles", require("./api/bundles.routes.cjs"));
app.use("/api/buyer", require("./api/buyer.inbox.cjs"));

/* ======================================================
   START
   ====================================================== */

const server = app.listen(PORT, () => {
  console.log("=======================================");
  console.log("API SERVER RUNNING");
  console.log("PORT:", PORT);
  console.log(
    "STRIPE KEY LOADED:",
    process.env.STRIPE_SECRET_KEY ? "true" : "false"
  );
  console.log("=======================================");
});

/* ======================================================
   SHUTDOWN
   ====================================================== */

process.on("SIGINT", () => {
  console.log("\n[SERVER] Shutting down");
  db.close();
  server.close(() => process.exit(0));
});
