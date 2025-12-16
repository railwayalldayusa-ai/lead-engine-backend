/**
 * aiClassifier.cjs – PACK 5
 * Classifies roofing-related customer intent.
 */

const { askAI } = require("./aiClient.cjs");

module.exports.classifyLead = async function classifyLead(text) {
    const prompt = `
Classify the roofing lead. Output JSON:
{
  "category": "Leak Repair | Replacement | Insurance | Storm Damage | Commercial | Residential | Unknown",
  "probability": number (0-1),
  "keywords": [ "…" ]
}
TEXT: """${text}"""
`;

    try {
        const raw = await askAI(prompt);
        return JSON.parse(raw);
    } catch (err) {
        console.log("⚠ AI classify fallback:", err.message);
        return { category: "Unknown", probability: 0.3, keywords: [] };
    }
};
