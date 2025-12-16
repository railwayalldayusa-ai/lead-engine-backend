const { Resend } = require("resend");
const db = require("../db/database.cjs");

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM_EMAIL = "Leads <leads@mckinneyroofingexperts.com>";

(async () => {
  console.log("=== FORCE SEND (NO CITY FILTER) ===");

  const buyers = await db.all("SELECT id,email FROM buyers WHERE email IS NOT NULL");

  for (const b of buyers) {
    const leads = await db.all(
      "SELECT id AS lead_id, title, description, city, url FROM leads ORDER BY urgency DESC LIMIT 5"
    );

    if (!leads.length) continue;

    await resend.emails.send({
      from: FROM_EMAIL,
      to: b.email,
      subject: "Sample homeowner roofing leads",
      html: "<p>Sample homeowner leads attached.</p>",
      attachments: [{
        filename: "leads.json",
        content: Buffer.from(JSON.stringify(leads, null, 2)).toString("base64")
      }]
    });

    console.log("SENT:", b.email);
  }

  console.log("=== DONE ===");
  process.exit(0);
})();
