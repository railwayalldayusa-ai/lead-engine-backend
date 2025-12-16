const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const { Resend } = require("resend");

(async () => {
  const key = process.env.RESEND_API_KEY || "";
  const from = process.env.RESEND_FROM || "Leads <leads@mckinneyroofingexperts.com>";
  const to = process.env.RESEND_TEST_TO || "";

  console.log("=== RESEND VERIFY ===");
  console.log("ENV FILE:", path.join(__dirname, "..", ".env"));
  console.log("RESEND_API_KEY:", key ? `${key.slice(0, 8)}…${key.slice(-4)}` : "MISSING");
  console.log("RESEND_FROM:", from);
  console.log("RESEND_TEST_TO:", to || "MISSING");
  console.log("=====================");

  if (!key) throw new Error("RESEND_API_KEY missing in backend/.env");
  if (!to) throw new Error("Set RESEND_TEST_TO in backend/.env to your real email");

  const resend = new Resend(key);

  const resp = await resend.emails.send({
    from,
    to,
    subject: "VERIFY RESEND KEY (prints message id)",
    html: "<p>If you see this, the key+project is correct.</p>"
  });

  console.log("SENT OK");
  console.log("MESSAGE_ID:", resp && resp.id ? resp.id : resp);
  process.exit(0);
})().catch((e) => {
  console.error("VERIFY FAILED:", e && e.message ? e.message : e);
  process.exit(1);
});
