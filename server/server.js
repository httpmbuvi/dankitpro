require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic status route
app.get('/api/status', (req, res) => {
    res.json({ success: true, message: 'Danki CMS API is running smoothly.' });
});

const dataPath = path.join(__dirname, 'data.json');

// GET Homepage Content
app.get('/api/content/homepage', (req, res) => {
    try {
        const rawData = fs.readFileSync(dataPath);
        const data = JSON.parse(rawData);
        res.json({ success: true, data: data.homepage });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error reading data.' });
    }
});

// POST (Update) Homepage Content
app.post('/api/content/homepage', (req, res) => {
    try {
        const rawData = fs.readFileSync(dataPath);
        const data = JSON.parse(rawData);
        
        data.homepage = { ...data.homepage, ...req.body };
        
        fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
        res.json({ success: true, message: 'Content updated successfully!' });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Error saving data.' });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
