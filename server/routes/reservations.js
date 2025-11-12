const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// POST /api/reservations
router.post('/', async (req, res) => {
  try {
    const newRes = new Reservation(req.body);
    await newRes.save();
    res.status(201).json(newRes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/reservations
router.get('/', async (req, res) => {
  try {
    const reservations = await Reservation.find();
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
