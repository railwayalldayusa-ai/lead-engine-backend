/**
 * aiUrgencyScorer.cjs
 * ------------------------------------------------------
 * Predicts urgency (0–100) using natural language cues.
 */

const client = require("./aiClient.cjs");

module.exports = async function aiUrgency(lead) {
    const text = lead.description || lead.business_name;

    const prompt = `
Evaluate urgency (0–100) of this roofing-related request:

"${text}"

Rules:
- Emergency = 90–100
- Storm damage = 70–90
- Leak / active damage = 60–80
- Estimate only = 20–40
- Marketing / business = <20

Respond ONLY with a number.
`;

    try {
        const res = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.1
        });

        return Number(res.choices[0].message.content.trim()) || 0;

    } catch (err) {
        console.log("❌ AI Urgency Error:", err.message);
        return 0;
    }
};
