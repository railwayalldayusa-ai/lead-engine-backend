module.exports = {
  roofing: {
    min: 4500,
    max: 12000,
    step: 500,
    raise_when_sell_through: 0.35,
    cooldown_minutes: 180
  },
  hvac: {
    min: 4000,
    max: 10000,
    step: 400,
    raise_when_sell_through: 0.30,
    cooldown_minutes: 240
  },
  plumbing: {
    min: 3500,
    max: 9000,
    step: 300,
    raise_when_sell_through: 0.30,
    cooldown_minutes: 240
  }
};
