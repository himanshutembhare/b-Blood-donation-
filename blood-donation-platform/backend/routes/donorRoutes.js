const express = require('express');
const { getDB } = require('../config/db');
const router = express.Router();

// Register donor
router.post('/register', async (req, res) => {
  try {
    const db = getDB();
    const { name, age, gender, blood_group, contact, location, email, password } = req.body;
    
    // Insert user
    const [userResult] = await db.execute(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password]
    );
    
    // Insert donor
    await db.execute(
      'INSERT INTO donors (user_id, age, gender, blood_group, contact, location) VALUES (?, ?, ?, ?, ?, ?)',
      [userResult.insertId, age, gender, blood_group, contact, location]
    );
    
    res.json({ message: 'Donor registered successfully', donorId: userResult.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search donors
router.get('/search', async (req, res) => {
  try {
    const db = getDB();
    const { blood_group, location } = req.query;
    
    let query = `
      SELECT d.*, u.name, u.email 
      FROM donors d 
      JOIN users u ON d.user_id = u.id 
      WHERE 1=1
    `;
    const params = [];
    
    if (blood_group) {
      query += ' AND d.blood_group = ?';
      params.push(blood_group);
    }
    
    if (location) {
      query += ' AND d.location LIKE ?';
      params.push(`%${location}%`);
    }
    
    const [donors] = await db.execute(query, params);
    res.json(donors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;