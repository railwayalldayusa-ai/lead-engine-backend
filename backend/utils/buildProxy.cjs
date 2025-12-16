const USER = "user-railway_LsjJ0";
const RAW_PASSWORD = "aaaWWW123+J++";
const HOST = "isp.oxylabs.io";

// Always encode — no one can break this again
const PASSWORD = encodeURIComponent(RAW_PASSWORD);

module.exports = function buildProxy(port) {
  return `http://${USER}:${PASSWORD}@${HOST}:${port}`;
};
