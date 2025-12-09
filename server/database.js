const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, '../database/inventory.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initializeDb();
    }
});

function initializeDb() {
    db.serialize(() => {
        // users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            role TEXT
        )`);

        // products table
        db.run(`CREATE TABLE IF NOT EXISTS products (
            sku TEXT PRIMARY KEY,
            name TEXT,
            category TEXT,
            stock INTEGER DEFAULT 0,
            safety_stock INTEGER,
            is_important BOOLEAN
        )`);

        // stock_history table
        db.run(`CREATE TABLE IF NOT EXISTS stock_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            product_sku TEXT,
            type TEXT,
            quantity INTEGER,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            user_id INTEGER,
            FOREIGN KEY (product_sku) REFERENCES products(sku),
            FOREIGN KEY (user_id) REFERENCES users(id)
        )`);

        // Seed initial data
        seedUsers();
        seedProducts();
    });
}

async function seedUsers() {
    const users = [
        { username: 'admin', password: 'adminpassword', role: 'admin' },
        { username: 'leader', password: 'leaderpassword', role: 'leader' },
        { username: 'clerk', password: 'clerkpassword', role: 'clerk' }
    ];

    const salt = await bcrypt.genSalt(10);

    users.forEach(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, salt);
        const stmt = `INSERT INTO users (username, password, role) SELECT ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM users WHERE username = ?)`;
        db.run(stmt, [user.username, hashedPassword, user.role, user.username]);
    });
    console.log('Users seeded.');
}


function seedProducts() {
    const products = [
        { sku: 'SKU-001', name: 'ノートPC', category: 'IT機器', stock: 5, safety_stock: 10, is_important: true },
        { sku: 'SKU-002', name: 'キーボード', category: 'IT機器', stock: 20, safety_stock: 15, is_important: false },
        { sku: 'SKU-003', name: 'マウス', category: 'IT機器', stock: 30, safety_stock: 15, is_important: false },
    ];

    products.forEach((p) => {
        const stmt = `INSERT INTO products (sku, name, category, stock, safety_stock, is_important) SELECT ?, ?, ?, ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM products WHERE sku = ?)`;
        db.run(stmt, [p.sku, p.name, p.category, p.stock, p.safety_stock, p.is_important, p.sku]);
    });
    console.log('Products seeded.');
}

module.exports = db;
