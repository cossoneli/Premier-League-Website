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

transactionSchema.methods.setSpendingNegative = function() {
    this.price = -this.price;
}

transactionSchema.methods.findMonth = function() {
    console.log(this.date.toISOString().slice(5,7));
}

const transaction = mongoose.model('Transaction', transactionSchema);

module.exports = transaction;