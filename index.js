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

// -----------------------------------------------------------MIDDLEWARE-----------------------------------------------------------

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true })); // parses form data

// --------------------------------------------------------------------------------------------------------------------------------


// -----------------------------------------------------------HTTP REQUESTS--------------------------------------------------------


app.get('/log', async (req, res) => {
    const transactions = await Transaction.find({});
    res.render('log', { transactions });
})

app.get('/balance', async (req, res) => {
    const incomeTransactions = await Transaction.find({category: "income"});
    res.render('balance', { incomeTransactions });
})

app.get('/expense-entry', async (req, res) => {
    const transactions = await Transaction.find({});
    res.render('expense-entry', { transactions } );
})

app.post('/expense-entry', async (req, res) => {
    const { price, category, date, description } = req.body;
    const newTransaction = new Transaction ({price, category, date, description});    
    await newTransaction.save();
    res.redirect('index');
})

app.get('/', async (req, res) => {
    const transactions = await Transaction.find({});
    res.render('log', { transactions });
})

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})


// --------------------------------------------------------------------------------------------------------------------------------