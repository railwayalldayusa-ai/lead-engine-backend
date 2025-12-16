/**
 * aiOutreach.cjs
 * ---------------------------------------------------------
 * Uses OpenAI to generate a tailored outreach email
 * to roofing buyers based on their profile + sample lead.
 */

const OpenAI = require("openai");
const { getTemplate } = require("./outreachTemplates.cjs");

const apiKey = process.env.OPENAI_API_KEY;
let client = null;

if (!apiKey) {
    console.log("❌ OPENAI_API_KEY missing (aiOutreach.cjs)");
} else {
    client = new OpenAI({ apiKey });
}

/**
 * generateOutreach(buyer, lead) -> { subject, html }
 */
module.exports.generateOutreach = async function generateOutreach(buyer = {}, lead = {}) {
    const fallback = getTemplate(lead, buyer);

    if (!client) {
        console.log("[aiOutreach] Using static template (no OpenAI client).");
        return {
            subject: fallback.subject,
            html: fallback.body
        };
    }

    try {
        const prompt = `
You are writing a short, high-conversion outreach email to a roofing contractor.

Goal:
- Convince them to engage with a lead engine that finds real roofing leads.
- Keep tone professional, clear, not spammy.
- No fake guarantees, no exaggerated claims.
- Mention that leads come from online signals (forums, classifieds, searches).

Buyer profile:
${JSON.stringify(buyer, null, 2)}

Example roofing lead:
${JSON.stringify(lead, null, 2)}

Static base template for guidance:
Subject: ${fallback.subject}
Body (HTML):
${fallback.body}

Return ONLY strict JSON like:
{
  "subject": "Your subject line",
  "html": "<p>Valid HTML ...</p>"
}
        `;

        const res = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You write concise, honest B2B outreach emails in clean HTML." },
                { role: "user", content: prompt }
            ],
            temperature: 0.5
        });

        const text = res.choices[0].message.content || "";
        let parsed;

        try {
            parsed = JSON.parse(text);
        } catch (e) {
            console.log("[aiOutreach] JSON parse failed, falling back to template.");
            return {
                subject: fallback.subject,
                html: fallback.body
            };
        }

        if (!parsed.subject || !parsed.html) {
            console.log("[aiOutreach] Missing subject/html, using fallback.");
            return {
                subject: fallback.subject,
                html: fallback.body
            };
        }

        return {
            subject: String(parsed.subject).trim(),
            html: String(parsed.html).trim()
        };
    } catch (err) {
        console.log("[aiOutreach] ERROR:", err.message);
        return {
            subject: fallback.subject,
            html: fallback.body
        };
    }
};
