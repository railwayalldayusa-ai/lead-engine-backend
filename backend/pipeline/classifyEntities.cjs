const db = require("../db/database.cjs");

function classifyLead(lead) {
  const text = `${lead.title || ""} ${lead.description || ""}`.toLowerCase();
  const url = (lead.url || "").toLowerCase();

  // HOMEOWNER DEMAND (high value)
  if (
    lead.source?.includes("reddit") &&
    lead.urgency >= 70 &&
    /leak|hail|storm|damage|repair|insurance|help/.test(text)
  ) {
    return "HOMEOWNER_DEMAND";
  }

  // CONTRACTOR BUYER
  if (
    /roofing|roofer|roof repair/.test(text) &&
    (lead.phone || lead.email)
  ) {
    return "CONTRACTOR_BUYER";
  }

  // DIRECTORY / INDEX PAGE
  if (
    /top |best |directory|list|compare/.test(text) ||
    /yelp|forbes|yellowpages|angi|homeadvisor/.test(url)
  ) {
    return "DIRECTORY_SOURCE";
  }

  // Everything else
  return "CONTENT_ONLY";
}

(async () => {
  console.log("=== ENTITY CLASSIFICATION START ===");

  const leads = await db.all(`
    SELECT id, source, title, description, urgency, url, phone, email
    FROM leads
    WHERE entity_type IS NULL
  `);

  let counts = {
    HOMEOWNER_DEMAND: 0,
    CONTRACTOR_BUYER: 0,
    DIRECTORY_SOURCE: 0,
    CONTENT_ONLY: 0
  };

  for (const lead of leads) {
    const entityType = classifyLead(lead);
    counts[entityType]++;

    await db.run(
      "UPDATE leads SET entity_type = ? WHERE id = ?",
      [entityType, lead.id]
    );
  }

  console.log("=== CLASSIFICATION COMPLETE ===");
  console.table(counts);
  process.exit(0);
})();
