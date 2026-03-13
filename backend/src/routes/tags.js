const express = require('express');
const router = express.Router();
const Tag = require('../models/Tag');
const Prompt = require('../models/Prompt');

// GET /api/tags
router.get('/', async (req, res, next) => {
  try {
    const tags = await Tag.find().sort({ name: 1 });
    const results = await Promise.all(
      tags.map(async (tag) => {
        const count = await Prompt.countDocuments({ tagIds: tag.id });
        return {
          ...tag.toJSON(),
          _count: { prompts: count },
        };
      })
    );
    res.json(results);
  } catch (err) {
    next(err);
  }
});

// POST /api/tags
router.post('/', async (req, res, next) => {
  try {
    const { name } = req.body;
    const tag = await Tag.findOneAndUpdate(
      { name },
      { name },
      { returnDocument: 'after', upsert: true }
    );
    res.status(201).json(tag.toJSON());
  } catch (err) {
    next(err);
  }
});

// PUT /api/tags/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { name } = req.body;
    const tag = await Tag.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    if (!tag) return res.status(404).json({ error: 'Tag not found' });
    res.json(tag.toJSON());
  } catch (err) {
    next(err);
  }
});

// DELETE /api/tags/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await Tag.findByIdAndDelete(req.params.id);
    await Prompt.updateMany(
      { tagIds: req.params.id },
      { $pull: { tagIds: req.params.id } }
    );
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
