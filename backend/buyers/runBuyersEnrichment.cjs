require("dotenv").config();
const enrich = require("./enrichBuyerEmails.cjs");

console.log("===================================");
console.log("?? BUYER ENRICHMENT PIPELINE");
console.log("===================================");

enrich()
  .then(() => {
    console.log("? ENRICHMENT COMPLETE");
    process.exit(0);
  })
  .catch(err => {
    console.error("? Enrichment failed", err);
    process.exit(1);
  });
