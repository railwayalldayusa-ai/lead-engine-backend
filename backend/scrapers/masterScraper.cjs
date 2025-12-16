const runAllSeekers = require("./runSeekers.cjs");

module.exports = async function masterScraper(city = "Dallas TX") {
  console.log("=== MASTER SCRAPER START ===");

  await runAllSeekers(city);

  console.log("=== MASTER SCRAPER END ===");
};
