const crypto = require("crypto");

module.exports = function normalize(raw) {
    const hash = crypto
        .createHash("sha256")
        .update(raw.text)
        .digest("hex");

    return {
        ...raw,
        hash,
        created_at: new Date().toISOString()
    };
};
