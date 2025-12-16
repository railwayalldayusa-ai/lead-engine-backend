const db = require("../db/init-db.cjs");
const purchase = require("../payments/create-checkout-session.cjs");

let leads = [];
let selected = 0;

function load() {
  db.all("SELECT * FROM leads ORDER BY urgency DESC", (_, rows) => {
    leads = rows || [];
    render();
  });
}

function render() {
  console.clear();
  console.log("LEADS (press number to select, B to buy, Q to quit)\n");
  leads.forEach((l, i) => {
    console.log(
      `${i === selected ? ">" : " "} ${i+1}. ${l.city} | ${l.description} | $${(l.price_cents/100).toFixed(2)}`
    );
  });
}

process.stdin.setRawMode(true);
process.stdin.resume();
process.stdin.on("data", async b => {
  const k = b.toString().trim().toLowerCase();
  if (k === "q") process.exit(0);
  if (k === "b") {
    const lead = leads[selected];
    const session = await purchase({ priceCents: lead.price_cents });
    console.log("\nPURCHASE OK:", session.url);
    return;
  }
  const n = parseInt(k, 10);
  if (!isNaN(n) && leads[n-1]) {
    selected = n-1;
    render();
  }
});

load();
