const { execSync } = require("child_process");

console.log("===================================");
console.log("?? FULL PIPELINE (STABLE MODE)");
console.log("===================================");

execSync("node backend/scrapers/runCategoryScrapers.cjs", { stdio: "inherit" });
execSync("node backend/scrapers/runSeekers.cjs", { stdio: "inherit" });
