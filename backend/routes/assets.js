const router = require('express').Router();
const { Asset, Category, Assignment, User } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/roleCheck');
const multer = require('multer');
const path = require('path');
const { Op } = require('sequelize');

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// Generate asset code
const generateCode = async () => {
  const count = await Asset.count();
  return `VF-ASSET-${String(count + 1).padStart(4, '0')}`;
};

// Get all assets
router.get('/', auth, async (req, res) => {
  try {
    const { search, category, status, page = 1, limit = 10 } = req.query;
    const where = {};
    if (search) where.name = { [Op.like]: `%${search}%` };
    if (category) where.category_id = category;
    if (status) where.status = status;

    const assets = await Asset.findAndCountAll({
      where,
      include: [{ model: Category, as: 'category' }],
      limit: parseInt(limit),
      offset: (page - 1) * limit,
      order: [['createdAt', 'DESC']]
    });
    res.json({ assets: assets.rows, total: assets.count, pages: Math.ceil(assets.count / limit) });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Get single asset with history
router.get('/:id', auth, async (req, res) => {
  try {
    const asset = await Asset.findByPk(req.params.id, {
      include: [
        { model: Category, as: 'category' },
        { model: Assignment, as: 'Assignments', include: [{ model: User, as: 'user' }] }
      ]
    });
    res.json(asset);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Create asset
router.post('/', auth, role('admin', 'manager'), upload.single('image'), async (req, res) => {
  try {
    const asset_code = await generateCode();
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;
    const asset = await Asset.create({ ...req.body, asset_code, image_url });
    res.status(201).json(asset);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Update asset
router.put('/:id', auth, role('admin', 'manager'), upload.single('image'), async (req, res) => {
  try {
    const updates = { ...req.body };
    if (req.file) updates.image_url = `/uploads/${req.file.filename}`;
    await Asset.update(updates, { where: { id: req.params.id } });
    res.json({ message: 'Asset updated' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Delete asset
router.delete('/:id', auth, role('admin'), async (req, res) => {
  try {
    await Asset.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;