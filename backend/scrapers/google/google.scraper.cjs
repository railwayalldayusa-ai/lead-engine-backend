const fetch = require("node-fetch");
const config = require("./google.config.cjs");

function urgency(text) {
  if (/hail|storm|insurance/i.test(text)) return 90;
  if (/leak|damage|repair/i.test(text)) return 75;
  return 60;
}

module.exports = async function scrapeGoogle() {
  if (!process.env[config.apiKeyEnv]) {
    console.error("[Google] API key missing");
    return [];
  }

  const leads = [];

  for (const loc of config.locations) {
    for (const kw of config.keywords) {
      const url =
        "https://maps.googleapis.com/maps/api/place/textsearch/json?" +
        `query=${encodeURIComponent(kw)}` +
        `&location=${loc.lat},${loc.lng}` +
        `&radius=${config.radius}` +
        `&key=${process.env[config.apiKeyEnv]}`;

      try {
        const res = await fetch(url);
        const json = await res.json();

        for (const r of json.results || []) {
          if (!r.formatted_address) continue;

          leads.push({
            source: "google_places",
            type: "seeker",
            city: loc.city,
            category: "roofing",
            description: `${r.name} — ${r.formatted_address}`.slice(0, 500),
            urgency: urgency(r.name),
            url: r.place_id
              ? `https://www.google.com/maps/place/?q=place_id:${r.place_id}`
              : null
          });
        }

      } catch (err) {
        console.error(`[Google] ${loc.city} (${kw}) failed: ${err.message}`);
      }
    }
  }

  return leads;
};
