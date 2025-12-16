/**
 * stripeBilling.cjs
 * ----------------------------------------------------------
 * Handles Stripe customer creation + charges.
 */

const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

module.exports = {
    async chargeBuyer(buyer, invoice) {
        try {
            // Create customer if missing
            if (!buyer.stripe_customer_id) {
                const customer = await stripe.customers.create({
                    email: buyer.email,
                    name: buyer.business_name || buyer.name
                });
                buyer.stripe_customer_id = customer.id;
            }

            // Create charge
            const payment = await stripe.paymentIntents.create({
                amount: Math.round(invoice.total * 100),
                currency: "usd",
                customer: buyer.stripe_customer_id,
                description: `Lead invoice ${invoice.invoiceId} (${invoice.month})`,
                automatic_payment_methods: { enabled: true }
            });

            console.log(`💳 Stripe charge created: $${invoice.total}`);
            return { success: true, payment };

        } catch (err) {
            console.log("❌ Stripe Billing Error:", err.message);
            return { success: false, error: err.message };
        }
    }
};
