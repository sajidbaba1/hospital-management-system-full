const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/authMiddleware');

// Note: Controller functions would be imported here
// For now, we'll use placeholder route handlers

// @route   GET /api/doctors
// @desc    Get all doctors
// @access  Public
router.get('/', (req, res) => {
  res.json({ message: 'Get all doctors' });
});

// @route   GET /api/doctors/:id
// @desc    Get single doctor
// @access  Public
router.get('/:id', (req, res) => {
  res.json({ message: `Get doctor with id ${req.params.id}` });
});

// @route   POST /api/doctors
// @desc    Create a doctor
// @access  Private (Admin only)
router.post('/', protect, authorize('admin'), (req, res) => {
  res.json({ message: 'Create new doctor', data: req.body });
});

// @route   PUT /api/doctors/:id
// @desc    Update doctor
// @access  Private (Admin or the doctor themselves)
router.put('/:id', protect, (req, res) => {
  res.json({ message: `Update doctor with id ${req.params.id}`, data: req.body });
});

// @route   DELETE /api/doctors/:id
// @desc    Delete doctor
// @access  Private (Admin only)
router.delete('/:id', protect, authorize('admin'), (req, res) => {
  res.json({ message: `Delete doctor with id ${req.params.id}` });
});

// @route   GET /api/doctors/:id/appointments
// @desc    Get doctor's appointments
// @access  Private
router.get('/:id/appointments', protect, (req, res) => {
  res.json({ message: `Get appointments for doctor with id ${req.params.id}` });
});

module.exports = router;