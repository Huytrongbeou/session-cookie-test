const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

// Register (for testing, not required for login/logout)
router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Missing fields' });
  try {
    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ message: 'User exists' });
    const user = new User({ username, password }); // Save plain password, let pre-save hook hash it
    await user.save();
    res.status(201).json({ message: 'User registered' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Missing fields' });
  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    req.session.userId = user._id;
    res.cookie('sid', req.sessionID, {
         httpOnly: true,
        secure:false,
    maxAge: 1000 * 60 * 60, });
    res.json({ message: 'Logged in' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: 'Logout failed' });
    res.clearCookie('sid');
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
  });
});

// Check session
router.get('/me', async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ message: 'Not logged in' });
  const user = await User.findById(req.session.userId).select('-password');
  res.json({ user });
});

module.exports = router;
