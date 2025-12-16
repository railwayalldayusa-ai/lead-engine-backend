const axios = require("axios");

const SOURCES = [
  "yelp",
  "angi",
  "thumbtack",
  "bbb",
  "houzz",
  "buildzoom",
  "expertise",
  "yellowpages",
  "manta"
];

async function runPremiumSeekers({ city, state, category }) {
  if (!city || !state || !category) {
    throw new Error("premiumSeekers requires city, state, category");
  }

  console.log(`>> Premium seekers: ${category} | ${city} ${state}`);

  const results = [];

  for (const source of SOURCES) {
    try {
      const url = buildSourceUrl(source, city, state, category);
      if (!url) continue;

      const res = await axios.get(url, {
        timeout: 20000,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
        }
      });

      if (typeof res.data !== "string") continue;

      const leads = extractLeads(source, res.data, city, state, category);
      results.push(...leads);

      console.log(`>> ${source}: ${leads.length}`);
    } catch (err) {
      console.warn(`>> ${source} error: ${err.message}`);
    }
  }

  return results;
}

function buildSourceUrl(source, city, state, category) {
  const q = encodeURIComponent(`${category} ${city} ${state}`);

  switch (source) {
    case "yelp":
      return `https://www.yelp.com/search?find_desc=${q}`;
    case "angi":
      return `https://www.angi.com/companylist/us/${state.toLowerCase()}/${city.toLowerCase().replace(/ /g,"-")}/${category.replace(/ /g,"-")}.htm`;
    case "thumbtack":
      return `https://www.thumbtack.com/search?query=${q}`;
    case "bbb":
      return `https://www.bbb.org/search?find_text=${q}`;
    case "houzz":
      return `https://www.houzz.com/professionals/search?query=${q}`;
    case "buildzoom":
      return `https://www.buildzoom.com/contractors/${city.toLowerCase().replace(/ /g,"-")}`;
    case "expertise":
      return `https://www.expertise.com/${state.toLowerCase()}/${city.toLowerCase().replace(/ /g,"-")}/${category.replace(/ /g,"-")}`;
    case "yellowpages":
      return `https://www.yellowpages.com/search?search_terms=${q}`;
    case "manta":
      return `https://www.manta.com/search?search=${q}`;
    default:
      return null;
  }
}

function extractLeads(source, html, city, state, category) {
  // Placeholder extractor — keeps pipeline alive
  // Real parsers can be swapped in per source
  return [];
}

module.exports = runPremiumSeekers;
