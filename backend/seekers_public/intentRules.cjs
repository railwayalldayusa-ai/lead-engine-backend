module.exports = [
  { pattern: /asap|urgent|emergency|today|now/i, score: 40 },
  { pattern: /need help|looking for|need a|seeking/i, score: 20 },
  { pattern: /\$[0-9]+|budget|quote|estimate/i, score: 15 },
  { pattern: /\bcall\b|\btext\b|\bphone\b|\bemail\b/i, score: 10 },
  { pattern: /just browsing|researching|thinking about/i, score: -20 }
];
