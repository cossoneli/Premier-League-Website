const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

const mongoose = require('mongoose');

const Transaction = require('./models/transaction');


mongoose.connect('mongodb://127.0.0.1:27017/transactions')
    .then(() => {
        console.log("Mongo CONNECTION");
    })
    .catch(err => {
        console.log("Mongo Error");
     })

// MIDDLEWARE

app.set(express.static(path.join(__dirname, 'views')));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'views')));
app.use(express.urlencoded({ extended: true })); // parses form data

app.get('/transactions/index', async (req, res) => {
    // const foodTransactions = await Transaction.find({category: "food"});
    // res.render('transactions/index', { foodTransactions })
    const transactions = await Transaction.find({});
    res.render('transactions/index', { transactions });
})

app.get('/transactions/balance', async (req, res) => {
    const incomeTransactions = await Transaction.find({category: "income"});
    res.render('transactions/balance', { incomeTransactions });
})

app.get('/transactions/expense-entry', async (req, res) => {
    const transactions = await Transaction.find({});
    res.render('transactions/expense-entry');
})

app.post('/transactions/expense-entry', async (req, res) => {
    const { price, category, date, description } = req.body;
    const newTransaction = new Transaction ({price, category, date, description});    
    await newTransaction.save();
    res.redirect('index');
})

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})