/**
 * enrichAI.cjs
 * -----------------------------------------------------
 * AI enhances the lead with:
 * - Business summary
 * - Lead interpretation
 * - Category + keywords
 */

const OpenAI = require("openai");
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports.enrichAI = async function (lead) {
    try {
        const prompt = `
Analyze this roofing lead and produce a JSON object:

Lead:
${JSON.stringify(lead)}

Return JSON:
{
  "business_summary": "...",
  "lead_expanded": "...",
  "category": "...",
  "keywords": ["...", "...", "..."]
}
        `;

        const res = await ai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }]
        });

        return JSON.parse(res.choices[0].message.content);

    } catch (e) {
        console.log("[enrichAI] ERROR:", e.message);
        return {
            business_summary: "",
            lead_expanded: "",
            category: "unknown",
            keywords: []
        };
    }
};
