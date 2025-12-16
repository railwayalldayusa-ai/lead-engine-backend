const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "jobState.json");

module.exports = {
    load() {
        try {
            if (!fs.existsSync(FILE)) return null;
            return JSON.parse(fs.readFileSync(FILE, "utf8"));
        } catch (err) {
            console.log("❌ jobState load error", err.message);
            return null;
        }
    },

    save(state) {
        try {
            fs.writeFileSync(FILE, JSON.stringify(state, null, 2));
        } catch (err) {
            console.log("❌ jobState save error", err.message);
        }
    },

    clear() {
        try {
            if (fs.existsSync(FILE)) fs.unlinkSync(FILE);
        } catch (err) {
            console.log("❌ jobState clear error", err.message);
        }
    }
};
