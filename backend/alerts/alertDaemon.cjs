const { exec } = require("child_process");

console.log("ALERT DAEMON STARTED");

setInterval(() => {
  exec("node backend/alerts/alertEngine.cjs", (err, out) => {
    if (err) console.error("Alert run error:", err.message);
    if (out) console.log(out.trim());
  });
}, 300000); // every 5 minutes
