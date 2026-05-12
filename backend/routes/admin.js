const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyAdmin } = require('../middleware/auth');

// Get all users
router.get('/users', verifyAdmin, async (req, res) => {
    try {
        const [users] = await db.execute('SELECT id, name, email, role, created_at FROM users');
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete user
router.delete('/users/:id', verifyAdmin, async (req, res) => {
    try {
        await db.execute('DELETE FROM users WHERE id = ?', [req.params.id]);
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get all reports (system activity)
router.get('/reports', verifyAdmin, async (req, res) => {
    try {
        const [reports] = await db.execute(`
            SELECT r.*, u.name as user_name 
            FROM reports r 
            JOIN users u ON r.user_id = u.id 
            ORDER BY r.created_at DESC
        `);
        res.json(reports);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add new crop
router.post('/crops', verifyAdmin, async (req, res) => {
    try {
        const { name, soil_type, min_temp, max_temp, min_humidity, max_humidity, rainfall_info, description } = req.body;
        await db.execute(
            'INSERT INTO crops (name, soil_type, min_temp, max_temp, min_humidity, max_humidity, rainfall_info, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [name, soil_type, min_temp, max_temp, min_humidity, max_humidity, rainfall_info, description]
        );
        res.json({ message: 'Crop added successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
