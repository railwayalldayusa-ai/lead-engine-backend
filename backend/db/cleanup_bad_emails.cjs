const db = require("./database.cjs");

async function cleanup() {
  console.log("?? Disabling malformed buyer emails...");

  await db.run(
    "UPDATE buyers SET active = 0 WHERE email LIKE '%www.%'"
  );

  console.log("? Bad emails disabled");
}

cleanup().catch(console.error);
