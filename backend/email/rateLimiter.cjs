"use strict";

/**
 * Simple rate limiter to avoid spam flags
 */

let lastSend = 0;

module.exports = async function rateLimit(ms = 3000) {
  const now = Date.now();
  const wait = Math.max(0, ms - (now - lastSend));

  if (wait > 0) {
    await new Promise(r => setTimeout(r, wait));
  }

  lastSend = Date.now();
};
