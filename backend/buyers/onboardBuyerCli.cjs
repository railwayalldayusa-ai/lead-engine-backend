const stripeOnboardBuyer = require("./stripeOnboardBuyer.cjs");

const buyerId = process.argv[2];
const paymentMethodId = process.argv[3];

if (!buyerId || !paymentMethodId) {
  console.log("Usage:");
  console.log("node backend/buyers/onboardBuyerCli.cjs <buyerId> <pm_xxx>");
  process.exit(1);
}

(async () => {
  try {
    const res = await stripeOnboardBuyer(Number(buyerId), paymentMethodId);
    console.log("Buyer onboarded:", res);
  } catch (e) {
    console.error("Onboarding failed:", e.message);
  }
})();
