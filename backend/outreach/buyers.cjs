/**
 * buyers.cjs
 * -----------------------------------------------------
 * Manages buyer records inside the buyers table.
 */

const db = require("../db/database.cjs");

module.exports.getActiveBuyers = function () {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM buyers WHERE active = 1`,
            [],
            (err, rows) => {
                if (err) return reject(err);
                resolve(rows || []);
            }
        );
    });
};

module.exports.getBuyerById = function (id) {
    return new Promise((resolve, reject) => {
        db.get(
            `SELECT * FROM buyers WHERE id = ?`,
            [id],
            (err, row) => {
                if (err) return reject(err);
                resolve(row);
            }
        );
    });
};
