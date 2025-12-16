const fs = require("fs");

module.exports = function saveProcessed(records, filePath) {
    try {
        fs.writeFileSync(filePath, JSON.stringify(records, null, 2));
        console.log("?? Processed leads saved:", filePath);
    } catch (err) {
        console.log("Save error:", err.message);
    }
};
