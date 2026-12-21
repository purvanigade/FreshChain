
const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true
        },

        batchNumber: {
            type: String,
            required: true,
            trim: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 0
        },

        manufacturingDate: {
            type: Date,
            default: null
        },

        expiryDate: {
            type: Date,
            required: true
        },

        supplier: {
            type: String,
            trim: true,
            default: ''
        },

        purchasePrice: {
            type: Number,
            min: 0,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate batch numbers for the same product
batchSchema.index(
    { product: 1, batchNumber: 1 },
    { unique: true }
);

const Batch = mongoose.model('Batch', batchSchema);

module.exports = Batch;
