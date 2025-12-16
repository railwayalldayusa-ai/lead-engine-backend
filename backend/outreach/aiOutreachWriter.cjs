/**
 * aiOutreachWriter.cjs
 * ---------------------------------------------------------------
 * AI writes custom outreach messages based on:
 * - lead data
 * - buyer profile
 * - storm-risk score (optional)
 * - industry category
 * - urgency
 */

const client = require("../ai/aiClient.cjs");

module.exports.generateOutreach = async function (lead, buyer, stormIndex = null) {

    const risk = stormIndex?.ai_score?.damage_probability || 0;

    const prompt = `
Write TWO versions of an outreach message.

1. **EMAIL** (professional, personalized, NOT salesy)
2. **SMS** (short, friendly, low-pressure)

Insert:
- Business name: ${buyer?.business_name || "Unknown Buyer"}
- Lead name/business: ${lead.business_name || "Homeowner"}
- Category: ${lead.category}
- City: ${lead.city}
- Phone: ${lead.phone}
- Storm damage probability: ${risk}%
- Lead urgency: ${lead.urgency}/100
- One-time respectful outreach rule

Return **strict JSON only** in this format:

{
  "email_subject": "",
  "email_body": "",
  "sms_text": ""
}

DO NOT add markdown or extra formatting.
`;

    try {
        const res = await client.chat.completions.create({
            model: "gpt-4o-mini",
            temperature: 0.4,
            messages: [{ role: "user", content: prompt }]
        });

        return JSON.parse(res.choices[0].message.content);

    } catch (err) {
        console.log("❌ Outreach AI Error:", err.message);
        return null;
    }
};
