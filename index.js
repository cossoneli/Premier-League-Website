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

app.get('/transactions/index', async (req, res) => {
    const transactions = await Transaction.find({});
    res.render('transactions/index', { transactions })
})

app.get('/transactions/balance', async (req, res) => {
    const transactions = await Transaction.find({});
    res.render('transactions/balance', { transactions });
})

app.get('/expense-entry', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'expense-entry.html'));
})

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})