const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    price: {
        type: Number,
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

transactionSchema.methods.setSpendingNegative = function() {
    this.price = -this.price;
}

const transaction = mongoose.model('Transaction', transactionSchema);

module.exports = transaction;