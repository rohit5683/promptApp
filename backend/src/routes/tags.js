const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

// GET /api/tags
router.get('/', async (req, res, next) => {
  try {
    const tags = await prisma.tag.findMany({
      orderBy: { name: 'asc' },
      include: { _count: { select: { prompts: true } } },
    });
    res.json(tags);
  } catch (err) {
    next(err);
  }
});

// POST /api/tags
router.post('/', async (req, res, next) => {
  try {
    const { name } = req.body;
    const tag = await prisma.tag.upsert({
      where: { name },
      create: { name },
      update: {},
    });
    res.status(201).json(tag);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/tags/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.tag.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
