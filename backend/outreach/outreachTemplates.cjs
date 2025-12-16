/**
 * outreachTemplates.cjs
 * ---------------------------------------------------------
 * Static base templates used as fallback / guidance for AI.
 */

module.exports.getTemplate = function getTemplate(lead = {}, buyer = {}) {
    const businessName = lead.business_name || "your company";
    const city = lead.city || "your area";
    const buyerName = buyer.name || "there";

    const subject = `High-intent roofing leads waiting in ${city}`;

    const body = `
<p>Hi ${buyerName},</p>

<p>We&apos;re connecting roofing contractors with <strong>real homeowners</strong> in ${city} who are actively looking for help with:</p>

<ul>
  <li>Storm and hail damage</li>
  <li>Full roof replacements</li>
  <li>Emergency leak repairs</li>
</ul>

<p>Our system continuously searches the web (forums, classifieds, local directories) for signals like:</p>

<ul>
  <li>&quot;Need a roofer ASAP&quot;</li>
  <li>&quot;Roof leaking after last storm&quot;</li>
  <li>&quot;Looking for roofing estimate&quot;</li>
</ul>

<p>We then match those opportunities to vetted roofers like you.</p>

<p>If you&apos;re interested in <strong>exclusive or first-look access</strong> to these kinds of leads in ${city}, just reply to this email and we&apos;ll share next steps.</p>

<p>Best regards,<br/>
Lead Engine Team</p>
`;

    return { subject, body };
};
