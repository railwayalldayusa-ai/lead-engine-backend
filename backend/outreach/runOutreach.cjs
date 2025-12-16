"use strict";

/**
 * Outreach Runner — BUSINESS LEADS ONLY
 * - Targets entity_type = business
 * - Uses leads.emails
 * - Skips seekers entirely
 */

require("dotenv").config();
require("../monitoring/processGuard.cjs");

const db = require("../db/database.cjs");
const sendEmail = require("../email/sendEmail.cjs");
const sanitizeEmail = require("../email/emailSanitizer.cjs");
const rateLimit = require("../email/rateLimiter.cjs");

const SUBJECT = "Exclusive roofing leads available in your area";
const HTML = `
<p>We have homeowners in your area actively requesting roof repair and replacement.</p>
<p>If you'd like access to exclusive, verified leads, reply and we’ll send details.</p>
`;

(async () => {
  try {
    console.log("OUTREACH STARTED (BUSINESS LEADS)");

    const leads = await db.all(`
      SELECT id, emails
      FROM leads
      WHERE entity_type = 'business'
        AND emails IS NOT NULL
        AND contacted IS NOT 1
    `);

    console.log("BUSINESS LEADS LOADED:", leads.length);

    let sent = 0;
    let skipped = 0;

    for (const lead of leads) {
      const emailList = lead.emails
        .split(",")
        .map(e => sanitizeEmail(e))
        .filter(Boolean);

      if (!emailList.length) {
        skipped++;
        continue;
      }

      const email = emailList[0];

      await rateLimit(3000);

      const success = await sendEmail({
        to: email,
        subject: SUBJECT,
        html: HTML
      });

      if (success) {
        await db.run(
          "UPDATE leads SET contacted = 1, contacted_at = datetime('now') WHERE id = ?",
          [lead.id]
        );
        sent++;
      }
    }

    console.log("OUTREACH COMPLETE");
    console.log("SENT:", sent);
    console.log("SKIPPED:", skipped);

    process.exit(0);

  } catch (err) {
    console.error("OUTREACH FAILED:", err.message);
    process.exit(1);
  }
})();
