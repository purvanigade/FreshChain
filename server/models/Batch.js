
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
            default: null,
            validate: {
                validator: function (value) {
                    if (value == null || value === '') return true;
                    if (Number.isNaN(new Date(value).getTime())) return false;

                    if (typeof value === 'string') {
                        const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(value);
                        if (!match) return true;

                        const year = Number(match[1]);
                        const month = Number(match[2]);
                        const day = Number(match[3]);
                        const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

                        return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth;
                    }

                    return true;
                },
                message: 'Manufacturing date must be a valid date'
            }
        },

        expiryDate: {
            type: Date,
            required: [true, 'Expiry date is required'],
            validate: {
                validator: function (value) {
                    if (value == null || value === '') return false;
                    if (Number.isNaN(new Date(value).getTime())) return false;

                    if (typeof value === 'string') {
                        const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(value);
                        if (!match) return true;

                        const year = Number(match[1]);
                        const month = Number(match[2]);
                        const day = Number(match[3]);
                        const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

                        return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth;
                    }

                    return true;
                },
                message: 'Expiry date must be a valid date'
            }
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

const isStrictValidDate = (value) => {
    if (value == null || value === '') return false;
    if (typeof value === 'string') {
        const match = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(value.trim());
        if (match) {
            const year = Number(match[1]);
            const month = Number(match[2]);
            const day = Number(match[3]);
            const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();

            if (month < 1 || month > 12 || day < 1 || day > daysInMonth) {
                return false;
            }
        }
    }

    return !Number.isNaN(new Date(value).getTime());
};

batchSchema.statics.validateDateRange = function (manufacturingDate, expiryDate) {
    if (expiryDate == null || expiryDate === '') {
        return 'Expiry date is required';
    }

    if (!isStrictValidDate(expiryDate)) {
        return 'Expiry date must be a valid date';
    }

    if (manufacturingDate != null && manufacturingDate !== '') {
        if (!isStrictValidDate(manufacturingDate)) {
            return 'Manufacturing date must be a valid date';
        }

        if (new Date(expiryDate) < new Date(manufacturingDate)) {
            return 'Expiry date must not be earlier than manufacturing date';
        }
    }

    return null;
};

batchSchema.pre('validate', function () {
    const dateError = this.constructor.validateDateRange(
        this.manufacturingDate,
        this.expiryDate
    );

    if (dateError) {
        this.invalidate(
            dateError.startsWith('Expiry')
                ? 'expiryDate'
                : 'manufacturingDate',
            dateError
        );
    }
});

const Batch = mongoose.model('Batch', batchSchema);

module.exports = Batch;
