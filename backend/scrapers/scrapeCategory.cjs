const db = require("../db/database.cjs");
const scrapeGoogle = require("./scrapeGoogleLeads.cjs");
const aliases = require("../config/category_aliases.cjs");

module.exports = async function scrapeCategory({ city, category, config }) {
  console.log(`?? ${category} | ${city}`);

  const canonicalCategory = aliases[category] || category;

  const leads = await scrapeGoogle({
    query: config.google_query,
    city
  });

  for (const lead of leads) {
    await db.run(
      `
      INSERT OR IGNORE INTO leads
      (name, email, phone, city, category, source)
      VALUES (?,?,?,?,?,?)
      `,
      [
        lead.name,
        lead.email,
        lead.phone,
        city,
        canonicalCategory,
        "google"
      ]
    );
  }

  console.log(`? ${canonicalCategory} leads saved: ${leads.length}`);
};
