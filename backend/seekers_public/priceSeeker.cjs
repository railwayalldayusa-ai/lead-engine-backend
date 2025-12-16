const pricing = require("./pricingMatrix.cjs");

module.exports = function priceSeeker({ category, city, intent_score }) {
  const state = city.split(" ").pop().toUpperCase();

  const base = pricing.categoryBase[category] || 3000;
  const multiplier = pricing.stateMultiplier[state] || 1.0;

  let intentMultiplier = 1.0;
  if (intent_score >= 70) intentMultiplier = 1.5;
  else if (intent_score >= 40) intentMultiplier = 1.25;
  else if (intent_score <= 10) intentMultiplier = 0.8;

  return {
    state,
    price_cents: Math.round(base * multiplier * intentMultiplier)
  };
};
