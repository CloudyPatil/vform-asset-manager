const router = require('express').Router();
const { Maintenance, Asset, User } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/roleCheck');

router.get('/', auth, async (req, res) => {
  try {
    const records = await Maintenance.findAll({
      include: [
        { model: Asset, as: 'asset' },
        { model: User, as: 'reportedBy', attributes: ['id', 'name'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(records);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const { asset_id, issue_description, maintenance_date } = req.body;
    const record = await Maintenance.create({
      asset_id, issue_description, maintenance_date,
      reported_by: req.user.id, status: 'pending'
    });
    await Asset.update({ status: 'maintenance' }, { where: { id: asset_id } });
    res.status(201).json(record);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id/resolve', auth, role('admin', 'manager'), async (req, res) => {
  try {
    const { cost, resolved_date } = req.body;
    const record = await Maintenance.findByPk(req.params.id);
    await record.update({ status: 'completed', cost, resolved_date });
    await Asset.update({ status: 'available' }, { where: { id: record.asset_id } });
    res.json({ message: 'Resolved' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', auth, role('admin', 'manager'), async (req, res) => {
  try {
    await Maintenance.update(req.body, { where: { id: req.params.id } });
    res.json({ message: 'Updated' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;