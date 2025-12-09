const express = require('express');
const Product = require('../models/product');
const { isAuthenticated, isClerk } = require('./auth');
const router = express.Router();


// Stock In
router.post('/in', isAuthenticated, isClerk, async (req, res) => {
    const { sku, quantity } = req.body;
    const userId = req.session.user.id;
    try {
        await Product.updateStock(sku, quantity, 'in');
        await Product.recordStockHistory(sku, 'in', quantity, userId);
        res.json({ message: 'Stock updated successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating stock.' });
    }
});


// Stock Out
router.post('/out', isAuthenticated, isClerk, async (req, res) => {
    const { sku, quantity } = req.body;
    const userId = req.session.user.id;
    try {
        await Product.updateStock(sku, quantity, 'out');
        await Product.recordStockHistory(sku, 'out', quantity, userId);
        res.json({ message: 'Stock updated successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating stock.' });
    }
});

module.exports = router;
