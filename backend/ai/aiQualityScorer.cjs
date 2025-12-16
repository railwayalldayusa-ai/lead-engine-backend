/**
 * aiQualityScorer.cjs
 * ------------------------------------------------------
 * Predicts the business value of a lead (0–100).
 */

const client = require("./aiClient.cjs");

module.exports = async function aiQuality(lead) {
    const text = lead.description || lead.business_name;

    const prompt = `
You are a roofing lead analyst.

Score the likelihood this is a *real, valuable roofing job* (0–100):

"${text}"

Consider:
- homeowner tone
- urgency
- storm damage words
- legitimate request vs spam
- clear service need

Respond ONLY with a number.
`;

    try {
        const res = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.0
        });

        return Number(res.choices[0].message.content.trim()) || 0;

    } catch (err) {
        console.log("❌ AI Quality Score Error:", err.message);
        return 0;
    }
};
