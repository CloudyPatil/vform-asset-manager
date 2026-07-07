const router = require('express').Router();
const { AssetRequest, User, Category } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/roleCheck');

router.get('/', auth, async (req, res) => {
  try {
    const where = req.user.role === 'staff' ? { user_id: req.user.id } : {};
    const requests = await AssetRequest.findAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'department'] },
        { model: Category, as: 'category' },
        { model: User, as: 'approvedBy', attributes: ['id', 'name'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(requests);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', auth, async (req, res) => {
  try {
    const request = await AssetRequest.create({ ...req.body, user_id: req.user.id });
    res.status(201).json(request);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id/approve', auth, role('admin', 'manager'), async (req, res) => {
  try {
    await AssetRequest.update(
      { status: 'approved', approved_by: req.user.id },
      { where: { id: req.params.id } }
    );
    res.json({ message: 'Approved' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id/reject', auth, role('admin', 'manager'), async (req, res) => {
  try {
    await AssetRequest.update(
      { status: 'rejected', approved_by: req.user.id },
      { where: { id: req.params.id } }
    );
    res.json({ message: 'Rejected' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;