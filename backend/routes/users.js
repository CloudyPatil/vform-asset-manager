const router = require('express').Router();
const { User, Assignment, Asset } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/roleCheck');
const bcrypt = require('bcryptjs');

// Get all users
router.get('/', auth, role('admin', 'manager'), async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get single user
router.get('/:id', auth, async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { attributes: { exclude: ['password'] } });
    res.json(user);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get user's assets
router.get('/:id/assets', auth, async (req, res) => {
  try {
    const assignments = await Assignment.findAll({
      where: { user_id: req.params.id, status: 'active' },
      include: [{ model: Asset, as: 'asset' }]
    });
    res.json(assignments);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Update user
router.put('/:id', auth, role('admin'), async (req, res) => {
  try {
    const { name, email, role: userRole, department, phone } = req.body;
    await User.update({ name, email, role: userRole, department, phone }, { where: { id: req.params.id } });
    res.json({ message: 'User updated' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Delete user
router.delete('/:id', auth, role('admin'), async (req, res) => {
  try {
    await User.destroy({ where: { id: req.params.id } });
    res.json({ message: 'User deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;