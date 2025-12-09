const express = require('express');
const path = require('path');
const session = require('express-session');
const { router: authRoutes } = require('./routes/auth');
const productRoutes = require('./routes/products');
const stockRoutes = require('./routes/stock');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());
app.use(session({
    secret: 'your-secret-key', // In production, use a more secure secret
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // For development; use true in production with HTTPS
}));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/stock', stockRoutes);

// Root route serves the login page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
