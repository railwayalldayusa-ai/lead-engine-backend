const { Resend } = require("resend");

if (!process.env.RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY missing");
}

module.exports = new Resend(process.env.RESEND_API_KEY);
