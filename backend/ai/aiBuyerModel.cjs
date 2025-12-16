/**
 * aiBuyerModel.cjs
 * Scores a buyer for a given lead.
 */

const OpenAI = require("openai");
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports.scoreBuyer = async function scoreBuyer(buyer, lead) {
    try {
        const prompt = `
Evaluate buyer suitability for this lead.
Return ONLY a number from 0–100.

BUYER:
- Region: ${buyer.region}
- Category: ${buyer.category}
- Min urgency allowed: ${buyer.min_urgency}
- Max radius: ${buyer.radius} miles

LEAD:
- City: ${lead.city}
- Category: ${lead.category}
- Urgency: ${lead.urgency}
        `;

        const res = await ai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }]
        });

        const raw = res.choices[0].message.content.trim();
        const score = Number(raw.replace(/[^0-9]/g, "")) || 0;

        return Math.min(100, Math.max(0, score));
    } catch (err) {
        console.log("[AI BUYER MODEL ERROR]:", err.message);
        return 0;
    }
};
