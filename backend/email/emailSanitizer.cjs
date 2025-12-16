"use strict";

/**
 * Reject invalid / dangerous email addresses
 */

module.exports = function sanitizeEmail(email) {
  if (!email) return null;

  const e = email.toLowerCase().trim();

  // Block invalid www mailboxes
  if (e.includes("@www.")) return null;

  // Basic structure check
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) return null;

  return e;
};
