module.exports = {
  FUNDED: "FUNDED",           // balance >= price, can buy
  DEPLETING: "DEPLETING",     // balance < buffer, buying continues
  EXHAUSTED: "EXHAUSTED",     // balance = 0, pause buyer
  STRIPE_READY: "STRIPE_READY",       // PM attached, top-up allowed
  STRIPE_PENDING: "STRIPE_PENDING",   // top-up failed, non-blocking
  STRIPE_UNSET: "STRIPE_UNSET"         // no PM, non-blocking
};
