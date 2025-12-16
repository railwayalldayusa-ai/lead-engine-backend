/**
 * smsNotify.cjs
 */

module.exports = async function smsNotify(buyer, lead) {
    if (!buyer.phone) return;

    console.log("📱 (SMS) Would notify:", buyer.phone);
    // Twilio code can be added later
};
