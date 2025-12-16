"use strict";

const sendEmail = require("./sendEmail.cjs");
const sanitizeEmail = require("./emailSanitizer.cjs");

/**
 * Send email to one lead safely
 */
module.exports = async function sendLeadEmail(lead, subject, html) {
  const safeEmail = sanitizeEmail(lead.email);

  if (!safeEmail) {
    console.log("SKIPPED INVALID EMAIL:", lead.email);
    return false;
  }

  await sendEmail({
    to: safeEmail,
    subject,
    html
  });

  return true;
};
