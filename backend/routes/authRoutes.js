const express = require('express');
const bcrypt = require('bcryptjs');
const db = require('../config/db.js');

const router = express.Router();

// Register
router.post('/register', (req, res) => {
  const { username, password } = req.body;

  const existing = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (existing) return res.status(400).json({ message: 'User already exists' });

  const hashed = bcrypt.hashSync(password, 10);
  db.prepare('INSERT INTO users (username, password) VALUES (?, ?)').run(username, hashed);

  res.status(201).json({ message: 'User created successfully' });
});

// Login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });

  const match = bcrypt.compareSync(password, user.password);
  if (!match) return res.status(400).json({ message: 'Invalid credentials' });

  res.status(200).json({ message: 'Login successful', userId: user.id });
});

module.exports = router;
