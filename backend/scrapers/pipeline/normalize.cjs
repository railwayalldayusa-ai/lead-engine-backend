const businessNormalizer = require("../business/businessNormalizer.cjs");

module.exports = function normalize(records = []) {
    return records.map(r => businessNormalizer(r));
};
