const db = require("../db/database.cjs");
const queue = require("./cityQueue.cjs");
const rules = require("./expansionRules.cjs");

(async () => {
  console.log("=== AUTO CITY EXPANSION ENGINE ===");

  const revRows = await db.all(
    "SELECT SUM(price_cents) AS revenue FROM seeker_sales WHERE status='sold'"
  );
  const revenue = revRows[0].revenue || 0;

  if (revenue < rules.min_total_revenue_cents) {
    console.log("BLOCKED: revenue gate");
    return;
  }

  const sellRows = await db.all(
    "SELECT COUNT(*) total, SUM(CASE WHEN status='sold' THEN 1 ELSE 0 END) sold FROM seeker_sales WHERE city_enabled=1"
  );
  const sellThrough = sellRows[0].sold / sellRows[0].total;

  if (sellThrough < rules.min_sell_through) {
    console.log("BLOCKED: sell-through gate");
    return;
  }

  const activeRows = await db.all(
    "SELECT COUNT(DISTINCT city) c FROM seeker_sales WHERE city_enabled=1"
  );
  if (activeRows[0].c >= rules.max_active_cities) {
    console.log("BLOCKED: city cap");
    return;
  }

  const lastLaunchRows = await db.all(
    "SELECT MAX(city_launched_at) last FROM seeker_sales"
  );
  if (lastLaunchRows[0].last) {
    const delta = Date.now() - Date.parse(lastLaunchRows[0].last);
    if (delta < rules.cooldown_hours_between_cities * 3600000) {
      console.log("BLOCKED: cooldown");
      return;
    }
  }

  const launchedRows = await db.all(
    "SELECT DISTINCT city FROM seeker_sales"
  );
  const launched = launchedRows.map(r => r.city);

  const next = queue.find(c => !launched.includes(c.city));
  if (!next) {
    console.log("NO CITIES LEFT");
    return;
  }

  console.log("LAUNCHING CITY:", next.city);

  await db.run(
    `
    INSERT INTO seeker_sales
      (seeker_id, city, state, category, price_cents, status, city_enabled, city_launched_at)
    VALUES
      (0, ?, ?, ?, ?, 'available', 1, datetime('now'))
    `,
    [next.city, next.state, next.category, next.base_price]
  );

  console.log("CITY LIVE:", next.city);
})();
