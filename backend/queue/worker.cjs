const jobQueue = require("./jobQueue.cjs");
const masterScraper = require("../scrapers/masterScraper.cjs");
const branding = require("../config/branding.cjs");

console.log(`??? Worker Started — ${branding.companyName}`);

async function runJob(job) {
    try {
        console.log(`?? Processing job: ${job.id} — ${job.city} / ${job.category}`);

        const results = await masterScraper(job.city, job.category);

        console.log(`?? Job ${job.id} collected ${results.length} leads`);
        jobQueue.complete(job.id);

    } catch (err) {
        console.error(`? Job ${job.id} failed:`, err.message);
        jobQueue.fail(job.id, err.message);
    }
}

// Main worker loop
async function loop() {
    const job = jobQueue.next();
    if (job) {
        await runJob(job);
    }

    setTimeout(loop, 2000); // keep worker alive
}

loop();
