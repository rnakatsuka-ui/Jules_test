const express = require('express');
const Product = require('../models/product');
const { isAuthenticated, isAdmin, isLeader } = require('./auth');
const router = express.Router();


// Get all products (for summary screen)
// Accessible by any authenticated user
router.get('/', isAuthenticated, async (req, res) => {
    try {
        const { keyword, important } = req.query;
        const filters = {};
        if (keyword) {
            filters.keyword = keyword;
        }
        if (important !== undefined) {
            filters.is_important = (important === 'true');
        }

        const products = await Product.getAll(filters);
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products.' });
    }
});


// Create a new product (for master registration)
// Accessible only by admin
router.post('/', isAuthenticated, isAdmin, async (req, res) => {
    try {
        await Product.create(req.body);
        res.status(201).json({ message: 'Product created successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error creating product.' });
    }
});


// Update a product's importance settings
// Accessible only by leader
router.put('/:sku/important', isAuthenticated, isLeader, async (req, res) => {
    const { sku } = req.params;
    const { safety_stock, is_important } = req.body;
    try {
        await Product.updateImportance(sku, safety_stock, is_important);
        res.json({ message: 'Product importance updated successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product importance.' });
    }
});


module.exports = router;
