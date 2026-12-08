const router = require('express').Router();
const Course = require('../models/Course');
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', async (req, res) => res.json(await Course.find().sort({ _id: -1 })));

router.get('/:id', async (req, res) => {
  try {
    const c = await Course.findById(req.params.id);
    if (!c) return res.status(404).json({ message: 'Not found' });
    res.json(c);
  } catch { res.status(400).json({ message: 'Bad id' }); }
});

router.post('/', protect, adminOnly, async (req, res) => res.json(await Course.create(req.body)));

router.put('/:id', protect, adminOnly, async (req, res) =>
  res.json(await Course.findByIdAndUpdate(req.params.id, req.body, { new: true })));

router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  await User.updateMany({}, { $pull: { enrolled: req.params.id } });
  res.json({ message: 'Deleted' });
});

router.post('/:id/enroll', protect, async (req, res) => {
  await User.findByIdAndUpdate(req.user._id, { $addToSet: { enrolled: req.params.id } });
  res.json({ message: 'Enrolled' });
});

module.exports = router;