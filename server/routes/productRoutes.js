
const express = require('express');
const router = express.Router();

const Product = require('../models/Product');
const Batch = require('../models/Batch');

// GET: Fetch all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: products.length,
            products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET: Fetch a single product by ID
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid product ID'
        });
    }
});

// GET: Fetch low-stock products
router.get('/alerts/low-stock', async (req, res) => {
    try {
        const products = await Product.find();

        const stockSummary = await Batch.aggregate([
            {
                $group: {
                    _id: '$product',
                    totalQuantity: { $sum: '$quantity' }
                }
            }
        ]);

        const lowStockProducts = products
            .map(product => {
                const stock = stockSummary.find(
                    item => item._id.toString() === product._id.toString()
                );

                const availableStock = stock
                    ? stock.totalQuantity
                    : 0;

                return {
                    _id: product._id,
                    name: product.name,
                    sku: product.sku,
                    unit: product.unit,
                    minimumStock: product.minimumStock,
                    availableStock,
                    shortage: Math.max(
                        product.minimumStock - availableStock,
                        0
                    )
                };
            })
            .filter(product =>
                product.availableStock < product.minimumStock
            );

        res.status(200).json({
            success: true,
            count: lowStockProducts.length,
            lowStockProducts
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// POST: Add a new product
router.post('/', async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: 'Product added successfully',
            product
        });
    } catch (error) {
        res.status(error.code === 11000 ? 409 : 400).json({
            success: false,
            message: error.code === 11000
                ? 'A product with this SKU already exists.'
                : error.message
        });
    }
});

// PUT: Update a product
router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            product
        });
    } catch (error) {
        res.status(error.code === 11000 ? 409 : 400).json({
            success: false,
            message: error.code === 11000
                ? 'A product with this SKU already exists.'
                : error.message
        });
    }
});

// DELETE: Delete a product
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid product ID'
        });
    }
});

module.exports = router;
