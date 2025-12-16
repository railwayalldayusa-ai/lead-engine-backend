const fs = require("fs");
const path = require("path");

const lockFile = path.join(__dirname,"..",".lock");

module.exports = {
  acquire() {
    if (fs.existsSync(lockFile)) {
      console.log("? Pipeline already running");
      process.exit(0);
    }
    fs.writeFileSync(lockFile, String(Date.now()));
  },
  release() {
    if (fs.existsSync(lockFile)) fs.unlinkSync(lockFile);
  }
};
