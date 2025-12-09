const db = require('../database');

/**
 * Get all products with optional filters.
 * @param {Object} filters - Filtering options { keyword, is_important }.
 * @returns {Promise<Array>} A list of products.
 */
function getAll(filters = {}) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM products`;
        const params = [];

        if (filters.keyword || filters.is_important !== undefined) {
            sql += ' WHERE ';
            const conditions = [];
            if (filters.keyword) {
                conditions.push(`(name LIKE ? OR sku LIKE ?)`);
                params.push(`%${filters.keyword}%`, `%${filters.keyword}%`);
            }
            if (filters.is_important !== undefined) {
                conditions.push(`is_important = ?`);
                params.push(filters.is_important);
            }
            sql += conditions.join(' AND ');
        }

        db.all(sql, params, (err, rows) => {
            if (err) {
                return reject(err);
            }
            resolve(rows);
        });
    });
}

/**
 * Create a new product.
 * @param {Object} product - The product to create.
 * @returns {Promise<void>}
 */
function create(product) {
    const { sku, name, category, safety_stock, is_important } = product;
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO products (sku, name, category, stock, safety_stock, is_important) VALUES (?, ?, ?, 0, ?, ?)`;
        db.run(sql, [sku, name, category, safety_stock, is_important], function (err) {
            if (err) {
                return reject(err);
            }
            resolve();
        });
    });
}

/**
 * Update stock for a product.
 * @param {string} sku - The product SKU.
 * @param {number} quantity - The quantity to add or remove.
 * @param {string} type - 'in' for stocking in, 'out' for stocking out.
 * @returns {Promise<void>}
 */
function updateStock(sku, quantity, type) {
    return new Promise((resolve, reject) => {
        const operator = type === 'in' ? '+' : '-';
        const sql = `UPDATE products SET stock = stock ${operator} ? WHERE sku = ?`;
        db.run(sql, [quantity, sku], function (err) {
            if (err) {
                return reject(err);
            }
            resolve();
        });
    });
}


/**
 * Update importance settings for a product.
 * @param {string} sku - The product SKU.
 * @param {number} safety_stock - The new safety stock.
 * @param {boolean} is_important - The new importance flag.
 * @returns {Promise<void>}
 */
function updateImportance(sku, safety_stock, is_important) {
    return new Promise((resolve, reject) => {
        const sql = `UPDATE products SET safety_stock = ?, is_important = ? WHERE sku = ?`;
        db.run(sql, [safety_stock, is_important, sku], function (err) {
            if (err) {
                return reject(err);
            }
            resolve();
        });
    });
}


/**
 * Record a stock transaction in the history.
 * @param {string} sku - Product SKU.
 * @param {string} type - 'in' or 'out'.
 * @param {number} quantity - The quantity transacted.
 * @param {number} userId - The ID of the user performing the action.
 * @returns {Promise<void>}
 */
function recordStockHistory(sku, type, quantity, userId) {
    return new Promise((resolve, reject) => {
        const sql = `INSERT INTO stock_history (product_sku, type, quantity, user_id) VALUES (?, ?, ?, ?)`;
        db.run(sql, [sku, type, quantity, userId], function (err) {
            if (err) {
                return reject(err);
            }
            resolve();
        });
    });
}


module.exports = {
    getAll,
    create,
    updateStock,
    updateImportance,
    recordStockHistory
};
