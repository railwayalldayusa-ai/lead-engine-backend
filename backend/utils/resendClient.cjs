require("dotenv").config({ path: "C:/projects/lead-engine/.env" });

const { Resend } = require("resend");

// Load key BEFORE constructor
const key = process.env.RESEND_API_KEY;

console.log("RESEND KEY LOADED:", key ? "YES" : "NO");

if (!key) {
    throw new Error("? RESEND_API_KEY missing from environment!");
}

// Build client correctly
const resend = new Resend(key);

module.exports = resend;
