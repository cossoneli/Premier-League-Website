const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

const mongoose = require('mongoose');
const Transaction = require('./models/transaction');
const methodOverride = require('method-override');

mongoose.connect('mongodb://127.0.0.1:27017/transactions')
    .then(() => {
        console.log("Mongo CONNECTION");
    })
    .catch(err => {
        console.log("Mongo Error");
     })

// -----------------------------------------------------------MIDDLEWARE-----------------------------------------------------------

app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.use(express.json());              // parses JSON
app.use(express.urlencoded({ extended: true })); // parses form data
app.use(methodOverride('_method'));

// --------------------------------------------------------------------------------------------------------------------------------


// -----------------------------------------------------------HTTP REQUESTS--------------------------------------------------------


// API ROUTE 

app.get("/api/transactions", async (req, res) => {
    const transactions = await Transaction.find({}).lean();  // .lean() ---> plain js objects, read only
    transactions.forEach(t => t.price = parseFloat(t.price.toString()));
    res.json(transactions);
})

app.get('/log', async (req, res) => {
    let transactions = await Transaction.find({});
    res.render('log', { transactions });
})

app.get('/balance', async (req, res) => {
    const incomeTransactions = await Transaction.find({category: "income"});
    const housingTransactions = await Transaction.find({category: "housing"});
    const transportationTransactions = await Transaction.find({category: "transport"});
    const foodTransactions = await Transaction.find({category: "food"});
    const entertainmentTransactions = await Transaction.find({category: "entertainment"});

    const transactions = await Transaction.find({});

    const month = transactions[0].findMonth(); // Need a method to change month

    res.render('balance', { incomeTransactions, housingTransactions, transportationTransactions, foodTransactions, entertainmentTransactions, month });
})

app.get('/expense-entry', async (req, res) => {
    const transactions = await Transaction.find({});
    res.render('expense-entry', { transactions } );
})

app.post('/expense-entry', async (req, res) => {
    const id = req.params.id;
    const { price, category, date, description } = req.body;
    const newTransaction = new Transaction ({price, category, date, description});
    
    // calls a mongoose instance method to set it as an expense (negative)
    if (category === "housing" || category === "transport" || category === "food" || category === "entertainment") {
        newTransaction.setSpendingNegative();
    }  

    await newTransaction.save();
    res.redirect("/log");
});

app.get('/log/:id', async (req, res) => {
    const log = await Transaction.findById(req.params.id);
    res.render('show', { log });
});

app.put('/log/:id', async (req, res) => {
    const { id } = req.params;
    await Transaction.findByIdAndUpdate(id, { ...req.body }, { new: true});
    res.redirect("/log");
})

app.get('/log/delete/:id', async (req, res) => {
    const { id } = req.params;
    await Transaction.findByIdAndDelete(id);
    res.redirect('/log');
});


app.delete('/log/delete/:id', async (req, res) => {
    const { id } = req.params;
    await Transaction.findByIdAndDelete(id);
    res.redirect("/log");
})


app.get('/', async (req, res) => {
    const transactions = await Transaction.find({});
    res.render('log', { transactions });
})

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})


// --------------------------------------------------------------------------------------------------------------------------------