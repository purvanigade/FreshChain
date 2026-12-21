
const express = require('express');
const router = express.Router();

const StockMovement = require('../models/StockMovement');
const Batch = require('../models/Batch');

// GET: Fetch all stock movements
router.get('/', async (req, res) => {
  try {
    const movements = await StockMovement.find()
      .populate('product', 'name sku category')
      .populate('batch', 'batchNumber')
      .sort({ movementDate: -1 });

    res.status(200).json({
      success: true,
      count: movements.length,
      movements
    });
  } catch (error) {
    console.error('Error fetching stock movements:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to fetch stock movements.'
    });
  }
});

// POST: Record a stock movement
router.post('/', async (req, res) => {
  try {
    const {
      product,
      batch,
      movementType,
      adjustmentDirection,
      quantity,
      reason
    } = req.body;

    // Validate required fields
    if (!product || !batch || !movementType || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Product, batch, movement type and quantity are required.'
      });
    }

    const movementQuantity = Number(quantity);

    if (!Number.isFinite(movementQuantity) || movementQuantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be greater than zero.'
      });
    }

    if (!['stock-in', 'stock-out', 'adjustment'].includes(movementType)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid movement type.'
      });
    }

    if (
      movementType === 'adjustment' &&
      !['increase', 'decrease'].includes(adjustmentDirection)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Adjustment direction must be increase or decrease.'
      });
    }

    // Find the selected batch
    const selectedBatch = await Batch.findById(batch);

    if (!selectedBatch) {
      return res.status(404).json({
        success: false,
        message: 'Inventory batch not found.'
      });
    }

    // Confirm that the batch belongs to the selected product
    if (selectedBatch.product.toString() !== product) {
      return res.status(400).json({
        success: false,
        message: 'Selected batch does not belong to this product.'
      });
    }

    // Calculate updated stock quantity
    let updatedQuantity = Number(selectedBatch.quantity);

    if (movementType === 'stock-in') {
      updatedQuantity += movementQuantity;
    } else if (movementType === 'stock-out') {
      if (updatedQuantity < movementQuantity) {
        return res.status(400).json({
          success: false,
          message: 'Insufficient stock available.'
        });
      }

      updatedQuantity -= movementQuantity;
    } else if (movementType === 'adjustment') {
      if (adjustmentDirection === 'increase') {
        updatedQuantity += movementQuantity;
      } else {
        if (updatedQuantity < movementQuantity) {
          return res.status(400).json({
            success: false,
            message: 'Adjustment cannot make stock negative.'
          });
        }

        updatedQuantity -= movementQuantity;
      }
    }

    // Update batch quantity
    selectedBatch.quantity = updatedQuantity;
    await selectedBatch.save();

    // Save movement history
    const newMovement = await StockMovement.create({
      product,
      batch,
      movementType,
      adjustmentDirection:
        movementType === 'adjustment' ? adjustmentDirection : undefined,
      quantity: movementQuantity,
      reason
    });

    const populatedMovement = await StockMovement.findById(newMovement._id)
      .populate('product', 'name sku category')
      .populate('batch', 'batchNumber');

    res.status(201).json({
      success: true,
      message: 'Stock movement recorded successfully.',
      movement: populatedMovement,
      updatedStock: updatedQuantity
    });

  } catch (error) {
    console.error('Error recording stock movement:', error);

    res.status(500).json({
      success: false,
      message: 'Unable to record stock movement.'
    });
  }
});

module.exports = router;
