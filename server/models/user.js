const db = require('../database');

/**
 * Finds a user by their username.
 * @param {string} username The username to search for.
 * @returns {Promise<Object|null>} The user object or null if not found.
 */
function findByUsername(username) {
    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
            if (err) {
                return reject(err);
            }
            resolve(row);
        });
    });
}

/**
 * Finds a user by their ID.
 * @param {number} id The user ID to search for.
 * @returns {Promise<Object|null>} The user object or null if not found.
 */
function findById(id) {
    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
            if (err) {
                return reject(err);
            }
            resolve(row);
        });
    });
}


module.exports = {
    findByUsername,
    findById,
};
