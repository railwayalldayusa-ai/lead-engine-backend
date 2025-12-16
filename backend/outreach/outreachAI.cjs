/**
 * outreachAI.cjs
 * -------------------------------------------------------------
 * AI template improver — rewrites email tone & message strength.
 */

require("dotenv").config();
const OpenAI = require("openai");
const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

module.exports.rewriteEmail = async function (template, businessName) {
    try {
        const prompt = `
Rewrite this outreach email more persuasively but still professional.
Business Name: ${businessName}

EMAIL TEMPLATE:
${template}
        `;

        const completion = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "Rewrite outreach emails to increase conversion." },
                { role: "user", content: prompt }
            ]
        });

        return completion.choices[0].message.content.trim();

    } catch (err) {
        console.log("AI rewrite error:", err.message);
        return template; // fallback
    }
};
