const crypto = require("crypto");

module.exports = function dedupe(leads) {
  const seen = new Set();
  return leads.filter(l => {
    const key = crypto
      .createHash("sha1")
      .update(l.source + l.description)
      .digest("hex");

    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};
