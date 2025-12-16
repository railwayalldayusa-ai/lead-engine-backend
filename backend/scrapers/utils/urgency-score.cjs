/**
 * scrapers/utils/urgency-score.cjs
 * ---------------------------------------------------------
 * Assigns urgency score (0–100) based on content signals
 */

const KEYWORDS = [
  { re: /hail|storm|wind|insurance/i, score: 40 },
  { re: /leak|water|damage|emergency/i, score: 35 },
  { re: /inspection|estimate|quote/i, score: 20 },
  { re: /roof repair|roof replacement/i, score: 25 },
  { re: /asap|urgent|immediately|now/i, score: 30 }
];

module.exports = function scoreUrgency(lead = {}) {
  let score = 0;
  const text = `${lead.title || ""} ${lead.description || ""}`;

  for (const rule of KEYWORDS) {
    if (rule.re.test(text)) {
      score += rule.score;
    }
  }

  if (lead.source === "reddit") score += 5;
  if (lead.source === "craigslist") score += 10;

  if (score > 100) score = 100;
  if (score < 0) score = 0;

  return score;
};
