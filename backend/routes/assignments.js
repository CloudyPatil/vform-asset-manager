const router = require('express').Router();
const { Assignment, Asset, User } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/roleCheck');

// Get all assignments
router.get('/', auth, async (req, res) => {
  try {
    const { status } = req.query;
    const where = status ? { status } : {};
    const assignments = await Assignment.findAll({
      where,
      include: [
        { model: Asset, as: 'asset' },
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'department'] },
        { model: User, as: 'assignedBy', attributes: ['id', 'name'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(assignments);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Assign asset
router.post('/', auth, role('admin', 'manager'), async (req, res) => {
  try {
    const { asset_id, user_id, expected_return_date, notes } = req.body;
    const asset = await Asset.findByPk(asset_id);
    if (!asset || asset.status !== 'available')
      return res.status(400).json({ message: 'Asset not available' });

    const assignment = await Assignment.create({
      asset_id, user_id,
      assigned_by: req.user.id,
      assigned_date: new Date(),
      expected_return_date, notes, status: 'active'
    });
    await Asset.update({ status: 'assigned' }, { where: { id: asset_id } });
    res.status(201).json(assignment);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Return asset
router.put('/:id/return', auth, role('admin', 'manager'), async (req, res) => {
  try {
    const assignment = await Assignment.findByPk(req.params.id);
    if (!assignment) return res.status(404).json({ message: 'Not found' });
    await assignment.update({ status: 'returned', actual_return_date: new Date() });
    await Asset.update({ status: 'available' }, { where: { id: assignment.asset_id } });
    res.json({ message: 'Asset returned' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;