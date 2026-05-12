const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Get crop suggestions based on input (temp, humidity, soil)
router.post('/suggest', async (req, res) => {
    try {
        const { temp, humidity, soil_type } = req.body;

        if (temp === undefined || humidity === undefined) {
            return res.status(400).json({ error: 'Temperature and humidity are required' });
        }

        let query = 'SELECT * FROM crops WHERE min_temp <= ? AND max_temp >= ? AND min_humidity <= ? AND max_humidity >= ?';
        let params = [temp, temp, humidity, humidity];

        if (soil_type) {
            query += ' AND soil_type = ?';
            params.push(soil_type);
        }

        const [crops] = await db.execute(query, params);
        res.json(crops);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all crops
router.get('/', async (req, res) => {
    try {
        const [crops] = await db.execute('SELECT * FROM crops');
        res.json(crops);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
