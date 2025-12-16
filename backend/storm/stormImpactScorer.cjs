/**
 * stormImpactScorer.cjs
 * -------------------------------------------------------------------
 * AI assigns 0–100 score for hail/wind/storm-damage probability.
 */

const client = require("../ai/aiClient.cjs");

module.exports = async function stormImpactScorer(data = {}) {
    const prompt = `
Given the following storm/hail indicators:

NOAA Alerts:
${JSON.stringify(data.alerts, null, 2)}

Hail Data:
${JSON.stringify(data.hail, null, 2)}

Compute:
{
  "storm_risk": 0-100,
  "hail_risk": 0-100,
  "damage_probability": 0-100,
  "reason": "Short explanation"
}

Consider severity, hail size, event type and area coverage.
Return strictly valid JSON.
`;

    try {
        const res = await client.chat.completions.create({
            model: "gpt-4o-mini",
            temperature: 0.1,
            messages: [{ role: "user", content: prompt }]
        });

        return JSON.parse(res.choices[0].message.content);

    } catch (err) {
        console.log("❌ Storm Impact AI Error:", err.message);
        return {
            storm_risk: 0,
            hail_risk: 0,
            damage_probability: 0,
            reason: "AI unavailable"
        };
    }
};
