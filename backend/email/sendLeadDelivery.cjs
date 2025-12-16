"use strict";

const db = require("../db/database.cjs");
const sendEmail = require("./sendEmail.cjs");

module.exports = async function sendLeadDelivery(leadId, buyerEmail) {
  const lead = await db.get(
    "SELECT * FROM leads WHERE id = ?",
    [leadId]
  );

  if (!lead) {
    throw new Error("Lead not found: " + leadId);
  }

  const subject = "Your Exclusive Roofing Lead";

  const html = `
    <h2>New Exclusive Lead</h2>
    <p><strong>City:</strong> ${lead.city}</p>
    <p><strong>Zip:</strong> ${lead.zipcode}</p>
    <p><strong>Description:</strong> ${lead.description}</p>
    <p><strong>Phone:</strong> ${lead.phones || "N/A"}</p>
    <p><strong>Email:</strong> ${lead.emails || "N/A"}</p>
  `;

  await sendEmail({
    to: buyerEmail,
    subject,
    html
  });

  console.log("LEAD DELIVERED:", leadId, "?", buyerEmail);
};
