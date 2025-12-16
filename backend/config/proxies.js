/**
 * OXYLABS ISP PROXIES
 * Credentials MUST be URL-ENCODED
 */

const USER = encodeURIComponent("railway_LsjJ0");
const PASS = encodeURIComponent("aaaWWW123+J++");
const HOST = "isp.oxylabs.io";

module.exports = [
  `http://${USER}:${PASS}@${HOST}:8001`,
  `http://${USER}:${PASS}@${HOST}:8002`,
  `http://${USER}:${PASS}@${HOST}:8003`,
  `http://${USER}:${PASS}@${HOST}:8004`,
  `http://${USER}:${PASS}@${HOST}:8005`,
  `http://${USER}:${PASS}@${HOST}:8006`,
  `http://${USER}:${PASS}@${HOST}:8007`,
  `http://${USER}:${PASS}@${HOST}:8008`,
  `http://${USER}:${PASS}@${HOST}:8009`,
  `http://${USER}:${PASS}@${HOST}:8010`
];
