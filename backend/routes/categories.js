const router = require('express').Router();
const { Category } = require('../models');
const auth = require('../middleware/auth');
const role = require('../middleware/roleCheck');

router.get('/', auth, async (req, res) => {
  try {
    const cats = await Category.findAll();
    res.json(cats);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.post('/', auth, role('admin', 'manager'), async (req, res) => {
  try {
    const cat = await Category.create(req.body);
    res.status(201).json(cat);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', auth, role('admin', 'manager'), async (req, res) => {
  try {
    await Category.update(req.body, { where: { id: req.params.id } });
    res.json({ message: 'Category updated' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/:id', auth, role('admin'), async (req, res) => {
  try {
    await Category.destroy({ where: { id: req.params.id } });
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;