const { Resend } = require("resend");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

if (!process.env.RESEND_API_KEY) throw new Error("RESEND_API_KEY missing");

const resend = new Resend(process.env.RESEND_API_KEY);
const db = new sqlite3.Database(path.join(__dirname, "..", "db", "leads.db"));

module.exports = function sendLeadsEmail(buyerEmail, leadIds) {
  return new Promise((resolve, reject) => {
    if (!leadIds || !leadIds.length) return resolve();
    const q = leadIds.map(()=>"?").join(",");
    db.all(
      `SELECT city, description, urgency FROM leads WHERE id IN (${q}) ORDER BY urgency DESC`,
      leadIds,
      async (err, rows) => {
        if (err) return reject(err);
        const html = `
          <h2>Your Purchased Roofing Leads</h2>
          <hr/>
          ${rows.map(r=>`
            <div>
              <strong>${r.city}</strong><br/>
              ${r.description}<br/>
              Urgency: ${r.urgency}
            </div>`).join("")}
        `;
        await resend.emails.send({
          from: "Leads <leads@mckinneyroofingexperts.com>",
          to: buyerEmail,
          subject: `Your ${rows.length} Roofing Leads`,
          html
        });
        resolve();
      }
    );
  });
};
