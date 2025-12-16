/**
 * aiLeadClassifier.cjs
 * ------------------------------------------------------
 * Classifies the lead into:
 * - category
 * - homeowner intent
 * - service type (emergency / estimate / storm damage)
 */

const client = require("./aiClient.cjs");

module.exports = async function aiLeadClassifier(lead) {
    const prompt = `
Classify the following roofing-related text:

TEXT:
${lead.description || lead.business_name}

Respond with JSON ONLY:

{
  "category": "...",
  "intent": "...",
  "service_type": "..."
}
`;

    try {
        const res = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.2
        });

        return JSON.parse(res.choices[0].message.content);

    } catch (err) {
        console.log("❌ AI Lead Classifier Error:", err.message);
        return {
            category: "roofing",
            intent: "unknown",
            service_type: "general"
        };
    }
};
