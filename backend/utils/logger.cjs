function timestamp() {
    return new Date().toISOString().replace("T", " ").split(".")[0];
}

module.exports = {
    info: msg => console.log(`[${timestamp()}] [INFO] ${msg}`),
    warn: msg => console.warn(`[${timestamp()}] [WARN] ${msg}`),
    error: msg => console.error(`[${timestamp()}] [ERROR] ${msg}`),
    debug: msg => console.log(`[${timestamp()}] [DEBUG] ${msg}`)
};
