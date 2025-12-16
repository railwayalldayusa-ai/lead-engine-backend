const resend = require("./emailClient.cjs");
const buyerLeadSold = require("./templates/buyerLeadSold.cjs");

module.exports = async function sendBuyerLeadEmail(buyerEmail, leadData) {
  const { subject, text, html } = buyerLeadSold(leadData);

  await resend.emails.send({
    from: "ServiceProAI <leads@serviceproai.com>",
    to: buyerEmail,
    subject,
    text,
    html
  });
};
