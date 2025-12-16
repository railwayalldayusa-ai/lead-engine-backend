/**
 * leadClassifier.cjs
 * -----------------------------------------------------
 * AI classifies lead type:
 * - Storm damage
 * - Insurance claim
 * - General inquiry
 * - Commercial vs Residential
 * - Urgency range (0–100)
 */

const OpenAI = require("openai");
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports.classifyLead = async function (leadText) {
    try {
        const prompt = `
Classify the following roofing lead.

Return JSON:
{
  "type": "...",
  "subcategory": "...",
  "urgency": 0-100,
  "is_commercial": true/false
}

Lead:
"${leadText}"
        `;

        const res = await ai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }]
        });

        return JSON.parse(res.choices[0].message.content);

    } catch (e) {
        console.log("[LeadClassifier] ERROR:", e.message);
        return {
            type: "unknown",
            subcategory: "unknown",
            urgency: 10,
            is_commercial: false
        };
    }
};
