/**
 * aiBuyerExplain.cjs
 * Human-readable explanation why a buyer was selected
 */

const OpenAI = require("openai");
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports.explain = async function (buyer, lead, score) {
    try {
        const prompt = `
Explain (2–3 sentences) why this buyer is a match for the lead.

BUYER:
${JSON.stringify(buyer, null, 2)}

LEAD:
${JSON.stringify(lead, null, 2)}

SCORE: ${score}
        `;

        const res = await ai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }]
        });

        return res.choices[0].message.content.trim();
    } catch (err) {
        return "No explanation available (AI error).";
    }
};
