const autoDialer = require("./dialer.cjs");

module.exports = function runCallCampaign() {
    const batch = autoDialer(40);

    console.log("?? CALL CAMPAIGN READY:", batch.length, "numbers loaded.");

    return batch;
};
