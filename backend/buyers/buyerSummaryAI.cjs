/**
 * buyerSummaryAI.cjs
 * Generates a 3–5 sentence summary of the buyer.
 */

const OpenAI = require("openai");
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports.generateBuyerSummary = async function (buyer, profile) {
    try {
        const prompt = `
Summarize this buyer in 3–5 sentences.
Focus on:
- Their category focus
- Region preference
- Behavior
- Responsiveness
- Ideal lead type

RETURN PURE TEXT — NO JSON.

Buyer:
${JSON.stringify(buyer, null, 2)}

Profile:
${JSON.stringify(profile, null, 2)}
        `;

        const res = await ai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }]
        });

        return res.choices[0].message.content.trim();

    } catch (e) {
        console.log("Buyer summary AI error:", e.message);
        return "Summary unavailable.";
    }
};
