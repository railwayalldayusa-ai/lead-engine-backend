const crypto = require("crypto");

module.exports = function hashLead(obj) {
    const raw = `${obj.source}|${obj.title}|${obj.description}|${obj.city}|${obj.state}`;
    return crypto.createHash("sha256").update(raw).digest("hex");
};
