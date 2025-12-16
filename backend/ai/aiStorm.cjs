/**
 * aiStorm.cjs – PACK 5
 * Detects hail / storm damage language.
 */

const { askAI } = require("./aiClient.cjs");

module.exports.detectStorm = async function detectStorm(text) {
    const prompt = `
Detect if this text indicates storm, hail, wind, or insurance-related roofing damage.
Output JSON:
{
  "storm_related": true/false,
  "confidence": number (0-1),
  "trigger_words": ["…"]
}
TEXT: """${text}"""
`;

    try {
        const raw = await askAI(prompt);
        return JSON.parse(raw);
    } catch (err) {
        return { storm_related: false, confidence: 0.2, trigger_words: [] };
    }
};
