// Import Express and dotenv
const express = require('express');
const path = require('path');
require('dotenv').config(); // Load PORT from .env file

const app = express();
const PORT = process.env.PORT || 3000;

// 1. JSON parsing middleware - allows us to read req.body as JSON
app.use(express.json());

// 2. Custom middleware to log every request (method, url, time)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // Pass to next route
});

// 3. Serve static files from public folder
app.use(express.static(path.join(__dirname, 'public')));

// GET / -> Serve static HTML page at /
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// POST /user -> Accepts {name, email}, responds "Hello, [name]!"
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    // Error handling: 400 if missing data
    if (!name || !email) {
        return res.status(400).json({
            error: "Missing data: 'name' and 'email' are required"
        });
    }

    res.json({ message: `Hello, ${name}!` });
});

// GET /user/:id -> "User [id] profile"
app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: `User ${id} profile` });
});

// 404 handler for unknown routes
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// Start server using PORT from .env
app.listen(PORT, () => {
    console.log(`My Week 2 API running on http://localhost:${PORT}`);
});