const db = require("../db/database.cjs");

module.exports = async function reserveLeads(buyerId, leads) {
  for (const lead of leads) {
    await db.run(
      `
      INSERT INTO buyer_leads (buyer_id, lead_id)
      VALUES (?, ?)
      `,
      [buyerId, lead.id]
    );
  }
};
