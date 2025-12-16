"use strict";

/**
 * Low-level email sender (Resend)
 * Logs success and failure
 */

require("dotenv").config();

const { Resend } = require("resend");
const logEmail = require("./emailLogger.cjs");

const resend = new Resend(process.env.RESEND_API_KEY);

module.exports = async function sendEmail({ to, subject, html }) {
  try {
    await resend.emails.send({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html
    });

    await logEmail({
      recipient: to,
      subject,
      status: "sent"
    });

    return true;
  } catch (err) {
    await logEmail({
      recipient: to,
      subject,
      status: "failed",
      error: err.message
    });

    console.error("EMAIL FAILED:", to, err.message);
    return false;
  }
};
