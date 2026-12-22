
const express = require('express');
const router = express.Router();

const Batch = require('../models/Batch');

// GET: Fetch all batches
router.get('/', async (req, res) => {
    try {
        const batches = await Batch.find()
            .populate('product', 'name category sku')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: batches.length,
            batches
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

// GET: Fetch batches for a particular product
router.get('/product/:productId', async (req, res) => {
    try {
        const batches = await Batch.find({
            product: req.params.productId
        })
            .populate('product', 'name category sku')
            .sort({ expiryDate: 1 });

        res.status(200).json({
            success: true,
            count: batches.length,
            batches
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Unable to fetch batches. Check the product ID.'
        });
    }
});

// POST: Add a new batch
router.post('/', async (req, res) => {
    try {
        const dateError = Batch.validateDateRange(
            req.body.manufacturingDate,
            req.body.expiryDate
        );

        if (dateError) {
            return res.status(400).json({
                success: false,
                message: dateError
            });
        }

        const batch = await Batch.create(req.body);

        const populatedBatch = await Batch.findById(batch._id)
            .populate('product', 'name category sku');

        res.status(201).json({
            success: true,
            message: 'Batch added successfully',
            batch: populatedBatch
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.code === 11000
                ? 'This batch number already exists for this product'
                : error.message
        });
    }
});

// PUT: Update a batch
router.put('/:id', async (req, res) => {
    try {
        const existingBatch = await Batch.findById(req.params.id)
            .select('manufacturingDate expiryDate');

        if (!existingBatch) {
            return res.status(404).json({
                success: false,
                message: 'Batch not found'
            });
        }

        const manufacturingDate = Object.prototype.hasOwnProperty.call(
            req.body,
            'manufacturingDate'
        )
            ? req.body.manufacturingDate
            : existingBatch.manufacturingDate;

        const expiryDate = Object.prototype.hasOwnProperty.call(
            req.body,
            'expiryDate'
        )
            ? req.body.expiryDate
            : existingBatch.expiryDate;

        const dateError = Batch.validateDateRange(
            manufacturingDate,
            expiryDate
        );

        if (dateError) {
            return res.status(400).json({
                success: false,
                message: dateError
            });
        }

        const batch = await Batch.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        ).populate('product', 'name category sku');

        if (!batch) {
            return res.status(404).json({
                success: false,
                message: 'Batch not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Batch updated successfully',
            batch
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.code === 11000
                ? 'This batch number already exists for this product'
                : error.message
        });
    }
});

// DELETE: Delete a batch
router.delete('/:id', async (req, res) => {
    try {
        const batch = await Batch.findByIdAndDelete(req.params.id);

        if (!batch) {
            return res.status(404).json({
                success: false,
                message: 'Batch not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Batch deleted successfully'
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid batch ID'
        });
    }
});

module.exports = router;
