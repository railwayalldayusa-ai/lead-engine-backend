/**
 * backend/utils/raw-body.js
 * --------------------------------
 * Express raw body middleware for Stripe
 */

module.exports = function rawBody(req, res, next) {
  let data = Buffer.from("");

  req.on("data", chunk => {
    data = Buffer.concat([data, chunk]);
  });

  req.on("end", () => {
    req.rawBody = data;
    next();
  });

  req.on("error", err => next(err));
};
