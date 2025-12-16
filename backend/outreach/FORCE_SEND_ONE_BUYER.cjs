require("dotenv").config({ path: require("path").join(__dirname, "..", ".env") });

const db = require("../db/database.cjs");
const { Resend } = require("resend");

const BUYER_ID = 37;
const LIMIT = 25;

(async () => {
  console.log("=== FORCE SEND ONE BUYER ===");

  if (!process.env.RESEND_API_KEY) {
    throw new Error("RESEND_API_KEY not loaded");
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const buyers = await db.all(
    "SELECT id, email FROM buyers WHERE id = ?",
    [BUYER_ID]
  );

  const buyer = buyers[0];
  if (!buyer) {
    console.error("Buyer not found");
    process.exit(1);
  }

  const leads = await db.all(
    `
    SELECT id, title, description, city, url
    FROM leads
    WHERE source = 'reddit'
      AND id NOT IN (
        SELECT lead_id FROM buyer_leads WHERE buyer_id = ?
      )
    LIMIT ?
    `,
    [BUYER_ID, LIMIT]
  );

  if (!leads.length) {
    console.log("No unsold leads available");
    process.exit(0);
  }

  const html = `
    <h2>Reddit Homeowner Leads (Sample Batch)</h2>
    <p>This is a limited sample batch.</p>
    <hr/>
    ${leads.map(l => `
      <p>
        <strong>${l.title || "Homeowner request"}</strong><br/>
        ${l.description || ""}<br/>
        <em>${l.city || ""}</em><br/>
        <a href="${l.url}" target="_blank">${l.url}</a>
      </p>
      <hr/>
    `).join("")}
  `;

  await resend.emails.send({
    from: "Leads <leads@mckinneyroofingexperts.com>",
    to: buyer.email,
    subject: "25 Reddit homeowner leads (sample)",
    html
  });

  for (const lead of leads) {
    await db.run(
      "INSERT INTO buyer_leads (buyer_id, lead_id) VALUES (?, ?)",
      [BUYER_ID, lead.id]
    );
  }

  await db.run(
    "INSERT INTO outreach_log (buyer_id, last_sent_at) VALUES (?, datetime('now'))",
    [BUYER_ID]
  );

  console.log("FORCE SENT:", buyer.email, leads.length);
  process.exit(0);
})();
