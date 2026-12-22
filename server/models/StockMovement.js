
const mongoose = require('mongoose');

const stockMovementSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },

    batch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Batch',
      required: true
    },

    movementType: {
      type: String,
      enum: ['stock-in', 'stock-out', 'adjustment'],
      required: true
    },

    adjustmentDirection: {
      type: String,
      enum: ['increase', 'decrease'],
      required: function () {
        return this.movementType === 'adjustment';
      }
    },

    quantity: {
      type: Number,
      required: true,
      validate: {
        validator: value => Number.isFinite(value) && value > 0,
        message: 'Quantity must be greater than zero.'
      }
    },

    reason: {
      type: String,
      trim: true,
      default: ''
    },

    movementDate: {
      type: Date,
      default: Date.now
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  'StockMovement',
  stockMovementSchema
);
