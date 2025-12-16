const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

if (!process.env.RESEND_API_KEY) {
  throw new Error("RESEND_API_KEY missing");
}

module.exports = async function sendEmail(to, lead) {
  try {
    const result = await resend.emails.send({
      from: "Leads <onboarding@resend.dev>",
      to,
      subject: "New Roofing Lead in Dallas",
      html: `
        <h2>New Roofing Lead</h2>
        <p><b>City:</b> ${lead.city}</p>
        <p><b>Description:</b> ${lead.description || "Roofing inquiry"}</p>
        <p><b>Contact:</b> ${lead.contact || "Reply to this email"}</p>
      `
    });

    return result;
  } catch (err) {
    console.error("EMAIL ERROR:", err.message);
    throw err;
  }
};
