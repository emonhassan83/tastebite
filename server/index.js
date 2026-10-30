const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const allData = require('./data/chefData.json');
const recipeData = require('./data/recipeData.json');

app.get('/', (req, res) => {
    res.json({ message: "tastebite server is running!" });
});

app.get('/allData', (req, res) => {
    res.json(allData);
});

app.get('/recipeData', (req, res) => {
    res.json(recipeData);
});

app.get('/recipeData/:id', (req, res) => {
    const id = req.params.id;
    const selectedData = recipeData.find(data => String(data.id) === String(id));
    if (!selectedData) {
        return res.status(404).json({ error: "Recipe not found" });
    }
    res.json(selectedData);
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(500).json({ error: "Internal server error" });
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}

module.exports = app;
