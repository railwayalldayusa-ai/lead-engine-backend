const cleanText = str => String(str || "").toLowerCase();

const INTENT_KEYWORDS = {
    emergency: [
        "roof leak", "leaking ceiling", "water coming in",
        "storm damage", "hail damage", "urgent roof"
    ],
    hiring: [
        "need roofer", "looking for roofer", "roofer needed",
        "recommend roofer", "seeking roofing", "hire contractor"
    ],
    estimate: [
        "roof estimate", "quote roof", "bid roof", "insurance claim roofing"
    ]
};

function checkIntent(text) {
    const clean = cleanText(text);

    let score = 0;
    let matches = [];

    for (const [type, words] of Object.entries(INTENT_KEYWORDS)) {
        for (const w of words) {
            if (clean.includes(w)) {
                score += 10;
                matches.push(w);
            }
        }
    }

    return {
        score,
        matches,
        isLead: score >= 10
    };
}

module.exports = { checkIntent };
