module.exports = function ivrRouter(dtmf) {
    switch (dtmf) {
        case "1":
            return "You selected roof leak. When did the leak start?";
        case "2":
            return "You selected storm or hail damage. Is the damage visible?";
        case "3":
            return "You selected new roof estimate. What city are you located in?";
        default:
            return "Press 1 for roof leak. Press 2 for storm damage. Press 3 for an estimate.";
    }
};
