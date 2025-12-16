const stateWeights = require("../config/state_weights.cjs");

module.exports = function resolvePrice(basePrice, city) {
  if (!city) return basePrice;

  const parts = city.split(" ");
  const state = parts[parts.length - 1];

  const weight = stateWeights[state] || 1.0;
  return Math.round(basePrice * weight);
};
