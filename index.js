const express = require('express');
const app = express();
const path = require('path');
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/balance', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'balance.html'));
})

app.get('/expense-entry', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'expense-entry.html'));
})

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
})