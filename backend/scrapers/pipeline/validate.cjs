/**
 * VALIDATION PIPELINE
 * ---------------------------------------------------
 * Only keeps good leads:
 *   - must have email OR phone OR website
 *   - must have name
 */

module.exports = function validate(records = []) {
    return records.filter(r => {
        const contact =
            (r.emails && r.emails.length) ||
            r.phone ||
            r.website;

        return r.name && contact;
    });
};
