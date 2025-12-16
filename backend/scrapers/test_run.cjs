require("dotenv").config({ path: "C:/projects/lead-engine/.env" });

const runMasterScraper = require("./masterScraper.cjs");

(async () => {
    const out = await runMasterScraper("Dallas TX", "roofing");
    console.log("FINAL OUTPUT:", out);
})();
