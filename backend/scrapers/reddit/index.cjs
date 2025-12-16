const reddit = require("./reddit.scraper.cjs");

/**
 * Canonical Reddit entrypoint
 * Always exports a FUNCTION
 */
module.exports = async function scrapeReddit(config) {
  if (typeof reddit === "function") {
    return reddit(config);
  }

  if (reddit && typeof reddit.scrape === "function") {
    return reddit.scrape(config);
  }

  throw new Error("Invalid reddit.scraper export shape");
};
