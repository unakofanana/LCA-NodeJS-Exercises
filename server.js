const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// ==========================================
// PRODUCTS ROUTES
// ==========================================

// GET /products
app.get('/products', (req, res) => {
    res.json({ message: "This is the GET products route" });
});

// POST /products
app.post('/products', (req, res) => {
    res.json({ message: "This is the POST products route, a new product was added" });
});

// PUT /products
app.put('/products', (req, res) => {
    res.json({ message: "This is the PUT products route, a product was fully updated" });
});

// PATCH /products
app.patch('/products', (req, res) => {
    res.json({ message: "This is the PATCH products route, a product was partially updated" });
});

// DELETE /products
app.delete('/products', (req, res) => {
    res.json({ message: "This is the DELETE products route, a product was removed" });
});


// ==========================================
// EMPLOYEES ROUTES
// ==========================================

// GET /employees
app.get('/employees', (req, res) => {
    res.json({ message: "This is the GET employees route" });
});

// POST /employees
app.post('/employees', (req, res) => {
    res.json({ message: "This is the POST employees route, a new employee was added" });
});

// PUT /employees
app.put('/employees', (req, res) => {
    res.json({ message: "This is the PUT employees route, a employee was fully updated" });
});

// PATCH /employees
app.patch('/employees', (req, res) => {
    res.json({ message: "This is the PATCH employees route, a employee was partially updated" });
});

// DELETE /employees
app.delete('/employees', (req, res) => {
    res.json({ message: "This is the DELETE employees route, a employee was removed" });
});


// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});