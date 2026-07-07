const router = require('express').Router();
const { Asset, Assignment, Maintenance, AssetRequest, User } = require('../models');
const { Op } = require('sequelize');
const auth = require('../middleware/auth');

router.get('/stats', auth, async (req, res) => {
  try {
    const today = new Date();

    const [totalAssets, available, assigned, maintenance, totalUsers,
      pendingRequests, overdueCount] = await Promise.all([
      Asset.count(),
      Asset.count({ where: { status: 'available' } }),
      Asset.count({ where: { status: 'assigned' } }),
      Asset.count({ where: { status: 'maintenance' } }),
      User.count(),
      AssetRequest.count({ where: { status: 'pending' } }),
      Assignment.count({ where: { status: 'active', expected_return_date: { [Op.lt]: today } } })
    ]);

    // Warranty expiring in 30 days
    const next30 = new Date();
    next30.setDate(next30.getDate() + 30);
    const warrantyExpiring = await Asset.count({
      where: { warranty_expiry: { [Op.between]: [today, next30] } }
    });

    res.json({ totalAssets, available, assigned, maintenance, totalUsers, pendingRequests, overdueCount, warrantyExpiring });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get('/recent-assignments', auth, async (req, res) => {
  try {
    const recent = await Assignment.findAll({
      limit: 5,
      order: [['createdAt', 'DESC']],
      include: [
        { model: Asset, as: 'asset', attributes: ['name', 'asset_code'] },
        { model: User, as: 'user', attributes: ['name', 'department'] }
      ]
    });
    res.json(recent);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;