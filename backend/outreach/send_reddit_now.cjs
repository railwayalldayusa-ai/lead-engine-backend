const { Resend } = require("resend");
const db = require("../db/database.cjs");

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = "Leads <leads@mckinneyroofingexperts.com>";

(async () => {
  console.log("=== SEND REDDIT LEADS NOW ===");

  // Get buyers
  const buyers = await db.all("SELECT email FROM buyers WHERE email IS NOT NULL");
  console.log("BUYERS:", buyers.length);
  if (!buyers.length) process.exit(0);

  // Get proven inventory
  const leads = await db.all(
    "SELECT title, description, city, url FROM leads WHERE source='reddit' LIMIT 20"
  );
  console.log("REDDIT LEADS:", leads.length);
  if (!leads.length) process.exit(0);

  const payload = JSON.stringify(leads, null, 2);

  for (const b of buyers) {
    await resend.emails.send({
      from: FROM,
      to: b.email,
      subject: "New homeowner roofing leads (sample)",
      html: `<p>Attached are sample homeowner leads.</p>`,
      attachments: [{
        filename: "reddit_leads.json",
        content: Buffer.from(payload).toString("base64")
      }]
    });
    console.log("SENT:", b.email);
  }

  console.log("=== DONE ===");
  process.exit(0);
})();
