module.exports = function zipDistance(z1, z2) {
    if (!z1 || !z2) return 99999;
    return Math.abs(parseInt(z1) - parseInt(z2)) / 10; 
};
