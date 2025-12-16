/**
 * aiDeduper.cjs
 * ------------------------------------------------------
 * Semantic duplicate detector using embeddings.
 */

const client = require("./aiClient.cjs");
const crypto = require("crypto");

module.exports = async function dedupe(leads) {
    if (leads.length <= 1) return leads;

    const texts = leads.map(l => l.description || l.business_name);

    try {
        const emb = await client.embeddings.create({
            model: "text-embedding-3-small",
            input: texts
        });

        const vectors = emb.data.map(d => d.embedding);

        const unique = [];
        const used = new Set();

        const cosine = (a, b) =>
            a.reduce((s, v, i) => s + v * b[i], 0) /
            (Math.sqrt(a.reduce((s, v) => s + v*v, 0)) *
             Math.sqrt(b.reduce((s, v) => s + v*v, 0)));

        for (let i = 0; i < leads.length; i++) {
            if (used.has(i)) continue;

            const group = [i];
            used.add(i);

            for (let j = i + 1; j < leads.length; j++) {
                if (used.has(j)) continue;

                const sim = cosine(vectors[i], vectors[j]);
                if (sim > 0.90) {
                    used.add(j);
                }
            }

            unique.push(leads[i]);
        }

        return unique;

    } catch (err) {
        console.log("❌ AI Deduper Error:", err.message);
        return leads;
    }
};
