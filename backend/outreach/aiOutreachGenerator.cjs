/**
 * aiOutreachGenerator.cjs
 * Creates personalized outreach content for a buyer based on lead.
 */

const OpenAI = require("openai");
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports.generateOutreach = async function (buyer, lead) {
    try {
        const prompt = `
You are an expert outreach copywriter.
Write a concise outreach email specifically for this buyer and this roofing lead.

TONE RULES:
- Professional
- Clear
- Direct
- No fluff
- One CTA

EMAIL MUST RETURN JSON WITH KEYS:
{
  "subject": "...",
  "body_html": "...",
  "body_text": "..."
}

BUYER DATA:
${JSON.stringify(buyer, null, 2)}

LEAD DATA:
${JSON.stringify(lead, null, 2)}
        `;

        const response = await ai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }]
        });

        const raw = response.choices[0].message.content.trim();
        const json = JSON.parse(raw);

        return json;

    } catch (err) {
        console.log("AI OUTREACH ERROR:", err.message);
        return {
            subject: "New roofing lead available",
            body_html: `<p>A new lead is available in ${lead.city}. Contact ASAP.</p>`,
            body_text: `A new lead is available in ${lead.city}.`
        };
    }
};
