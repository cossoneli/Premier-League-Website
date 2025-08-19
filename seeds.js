const mongoose = require('mongoose');

const Transaction = require('./models/transaction');

mongoose.connect('mongodb://127.0.0.1:27017/transactions')
    .then(() => {
        console.log("Mongo CONNECTION");

        const seedTransactions = [
            {
                price: 10.00,
                category: "Other",
                description: "Laundromat"
            },
            {
                price: 32.31,
                category: "Utilities"
            },
            {
                price: 67.53,
                category: "Food",
                description: "Groceries"
            }
        ];

        Transaction.insertMany(seedTransactions)
    })
    .catch(err => {
        console.log(err);
     })


