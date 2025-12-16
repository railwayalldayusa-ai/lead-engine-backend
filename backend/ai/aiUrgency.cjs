/**
 * aiUrgency.cjs – PACK 5
 * Uses AI to generate urgency score based on description text.
 */

const { askAI } = require("./aiClient.cjs");

module.exports.scoreUrgency = async function scoreUrgency(text) {
    const prompt = `
Analyze this user text for roofing urgency. Output ONLY a JSON:
{
  "urgency": number (0-100),
  "reason": "short explanation"
}
TEXT: """${text}"""
`;

    try {
        const raw = await askAI(prompt);
        return JSON.parse(raw);
    } catch (err) {
        console.log("⚠ Urgency AI failed:", err.message);
        return { urgency: 10, reason: "fallback score" };
    }
};
