const { Resend } = require("resend");

(async () => {
  const resend = new Resend(process.env.RESEND_API_KEY);
  console.log("FINAL SEND START");

  await resend.emails.send({
    from: "Leads <leads@mckinneyroofingexperts.com>",
    to: "YOUR_REAL_EMAIL@HERE",
    subject: "FINAL TEST – confirm delivery",
    html: "<p>This is a single forced send.</p>"
  });

  console.log("FINAL SEND OK");
  process.exit(0);
})();
