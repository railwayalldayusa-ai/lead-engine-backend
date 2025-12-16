const axios = require("axios");

const ALERT_WEBHOOK = process.env.ALERT_WEBHOOK_URL || null;

module.exports = async function sendAlert(title, message) {
  if (!ALERT_WEBHOOK) {
    console.log("[ALERT]", title, "-", message);
    return;
  }

  try {
    await axios.post(ALERT_WEBHOOK, {
      text: `🚨 ${title}\n${message}`
    });
  } catch (e) {
    console.error("Alert failed:", e.message);
  }
};
