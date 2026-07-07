const router = require('express').Router();
const { Asset, Category, Assignment, Maintenance, User } = require('../models');
const sequelize = require('../config/db');
const auth = require('../middleware/auth');
const role = require('../middleware/roleCheck');

router.get('/summary', auth, role('admin', 'manager'), async (req, res) => {
  try {
    const byCategory = await Asset.findAll({
      attributes: ['category_id', [sequelize.fn('COUNT', sequelize.col('Asset.id')), 'count']],
      include: [{ model: Category, as: 'category', attributes: ['name'] }],
      group: ['category_id', 'category.id']
    });
    const maintenanceCost = await Maintenance.findAll({
      attributes: [[sequelize.fn('SUM', sequelize.col('cost')), 'total']],
      where: { status: 'completed' }
    });
    res.json({ byCategory, maintenanceCost: maintenanceCost[0] });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;