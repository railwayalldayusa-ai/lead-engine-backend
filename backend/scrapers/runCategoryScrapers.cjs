const scrapeGoogleLeads = require("./scrapeGoogleLeads.cjs");
const cities = require("../config/cities.generated.cjs");

const categories = [
  "roofing contractor",
  "plumbing",
  "hvac",
  "electrical"
];

(async () => {
  console.log("===================================");
  console.log("??? CATEGORY SCRAPERS RUN (DIRECT)");
  console.log("===================================");

  for (const city of cities) {
    for (const category of categories) {
      const [c, s] = city.split(" ");
      await scrapeGoogleLeads({ city, category });
    }
  }

  console.log("? CATEGORY SCRAPERS COMPLETE");
})();
