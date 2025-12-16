const db = require("../db/db.cjs");
const hashBusiness = require("./hashBusiness.cjs");

module.exports.saveBusiness = function saveBusiness(biz) {
    const hash = hashBusiness(biz);

    const exists = db.query("SELECT id FROM business_unique WHERE hash = ?").get(hash);
    if (exists) return;

    const insert = db.query(`
        INSERT INTO business_raw
        (source, business_name, address, website, phone, rating, review_count, category, city, emails, scraped_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insert.run(
        biz.source,
        biz.business_name,
        biz.address,
        biz.website,
        biz.phone,
        biz.rating,
        biz.review_count,
        biz.category,
        biz.city,
        biz.emails || "",
        biz.scraped_at
    );

    db.query("INSERT INTO business_unique (hash, created_at) VALUES (?, ?)").run(
        hash,
        new Date().toISOString()
    );
};
