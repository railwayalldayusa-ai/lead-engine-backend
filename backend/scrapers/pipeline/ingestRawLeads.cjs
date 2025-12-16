const db = require("../../db/database.cjs");

module.exports = async function ingestRawLeads(leads) {
  if (!Array.isArray(leads) || leads.length === 0) return;

  for (const lead of leads) {
    try {
      await db.run(
        `
        INSERT INTO leads (
          source,
          title,
          description,
          city,
          urgency,
          url,
          entity_type,
          created_at
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'))
        `,
        [
          lead.source || "seeker",
          lead.title || "",
          lead.description || "",
          lead.city || "",
          lead.urgency || 0,
          lead.url || "",
          lead.entity_type || "HOMEOWNER_DEMAND"
        ]
      );
    } catch (_) {}
  }
};
