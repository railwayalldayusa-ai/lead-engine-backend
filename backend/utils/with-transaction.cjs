const sqlite3 = require("sqlite3").verbose();

module.exports = function withTransaction(db, fn) {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      db.run("BEGIN IMMEDIATE TRANSACTION");
      fn()
        .then(() => {
          db.run("COMMIT", err => {
            if (err) {
              db.run("ROLLBACK");
              reject(err);
            } else resolve();
          });
        })
        .catch(err => {
          db.run("ROLLBACK");
          reject(err);
        });
    });
  });
};
