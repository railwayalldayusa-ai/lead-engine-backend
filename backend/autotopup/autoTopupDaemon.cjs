const { exec } = require("child_process");

console.log("AUTO TOP-UP DAEMON STARTED");

setInterval(() => {
  exec("node backend/autotopup/autoTopupEngine.cjs", (err, out) => {
    if (err) console.error("Top-up error:", err.message);
    if (out) console.log(out.trim());
  });
}, 300000);
