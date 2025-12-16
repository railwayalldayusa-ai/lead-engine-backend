const { Resend } = require("resend");
const db = require("../db/database.cjs");

if (!process.env.RESEND_API_KEY) {
  console.error("? RESEND_API_KEY not set");
  process.exit(1);
}

const resend = new Resend(process.env.RESEND_API_KEY);
const LOCK_MS = 48 * 60 * 60 * 1000;

// ---- schema safety ----
async function ensureSchema() {
  await db.run(`
    CREATE TABLE IF NOT EXISTS outreach_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      buyer_id INTEGER,
      sent_at TEXT,
      buyer_replied INTEGER DEFAULT 0
    )
  `);

  try {
    await db.run(
      "ALTER TABLE outreach_log ADD COLUMN buyer_replied INTEGER DEFAULT 0"
    );
  } catch (_) {}
}

// ---- lock logic (NO db.get) ----
async function canEmail(buyerId) {
  const rows = await db.all(
    `
    SELECT sent_at, buyer_replied
    FROM outreach_log
    WHERE buyer_id = ?
    ORDER BY sent_at DESC
    LIMIT 1
    `,
    [buyerId]
  );

  if (!rows || rows.length === 0) return true;

  const row = rows[0];

  if (row.buyer_replied === 1) return true;

  const lastSent = new Date(row.sent_at).getTime();
  return Date.now() - lastSent >= LOCK_MS;
}

async function send(to, subject, html) {
  return resend.emails.send({
    from: "Leads <leads@yourdomain.com>",
    to,
    subject,
    html
  });
}

(async () => {
  console.log("=== BUYER EMAIL SEND START ===");
  await ensureSchema();

  const buyers = await db.all(
    `
    SELECT id, email, city
    FROM buyers
    WHERE email IS NOT NULL
    `
  );

  for (const buyer of buyers) {
    const allowed = await canEmail(buyer.id);

    if (!allowed) {
      console.log("?? 48h lock:", buyer.email);
      continue;
    }

    const leads = await db.all(
      `
      SELECT l.*
      FROM leads l
      LEFT JOIN buyer_leads bl
        ON bl.lead_id = l.id AND bl.buyer_id = ?
      WHERE l.entity_type = 'HOMEOWNER_DEMAND'
        AND l.city LIKE ?
        AND bl.id IS NULL
      ORDER BY l.urgency DESC
      LIMIT 10
      `,
      [buyer.id, "%" + buyer.city + "%"]
    );

    if (!leads || leads.length === 0) continue;

    const html =
      "<h2>New Homeowner Leads</h2><ul>" +
      leads.map(l =>
        `<li><b>${l.city}</b><br>${l.description}<br>Urgency: ${l.urgency}</li>`
      ).join("") +
      "</ul>";

    try {
      await send(
        buyer.email,
        `?? ${leads.length} New Roofing Leads in ${buyer.city}`,
        html
      );

      await db.run(
        `
        INSERT INTO outreach_log (buyer_id, sent_at, buyer_replied)
        VALUES (?, datetime('now'), 0)
        `,
        [buyer.id]
      );

      for (const l of leads) {
        await db.run(
          "INSERT INTO buyer_leads (buyer_id, lead_id) VALUES (?, ?)",
          [buyer.id, l.id]
        );
      }

      console.log("? Sent:", buyer.email, leads.length);
    } catch (e) {
      console.error("? Send failed:", buyer.email, e.message);
    }
  }

  console.log("=== BUYER EMAIL SEND END ===");
  process.exit(0);
})();
