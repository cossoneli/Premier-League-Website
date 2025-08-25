const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    price: {
        type: mongoose.Schema.Types.Decimal128,
        required: true
    },
    category: {
        type: String
    },
    date: {
        type: Date
    },
    description: {
        type: String
    }
});

transactionSchema.statics.sortBy = function(category, asc) {
    return this.find().sort({ [category]: asc });
}

transactionSchema.methods.setSpendingNegative = function() {
    this.price = -this.price;
}

transactionSchema.methods.findMonth = function() {
    return this.date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
}

const transaction = mongoose.model('Transaction', transactionSchema);

module.exports = transaction;