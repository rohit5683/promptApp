const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

// GET /api/collections
router.get('/', async (req, res, next) => {
  try {
    const collections = await prisma.collection.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        _count: { select: { prompts: true } },
        prompts: {
          take: 3,
          include: { category: true },
        },
      },
    });
    const formattedCollections = collections.map(c => ({
      ...c,
      prompts: c.prompts.map(p => ({ prompt: p })),
    }));
    res.json(formattedCollections);
  } catch (err) {
    next(err);
  }
});

// GET /api/collections/:id
router.get('/:id', async (req, res, next) => {
  try {
    const collection = await prisma.collection.findUnique({
      where: { id: req.params.id },
      include: {
        prompts: {
          include: { category: true, tags: true },
        },
      },
    });
    if (!collection) return res.status(404).json({ error: 'Collection not found' });
    const formattedCollection = {
      ...collection,
      prompts: collection.prompts.map(p => ({ prompt: { ...p, tags: p.tags.map(t => ({ tag: t })) } })),
    };
    res.json(formattedCollection);
  } catch (err) {
    next(err);
  }
});

// POST /api/collections
router.post('/', async (req, res, next) => {
  try {
    const { name, description, promptIds } = req.body;
    const collection = await prisma.collection.create({
      data: {
        name,
        description: description || null,
        prompts: promptIds && promptIds.length > 0
          ? { connect: promptIds.map(id => ({ id })) }
          : undefined,
      },
      include: { _count: { select: { prompts: true } } },
    });
    res.status(201).json(collection);
  } catch (err) {
    next(err);
  }
});

// PUT /api/collections/:id
router.put('/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, description } = req.body;
    const collection = await prisma.collection.update({
      where: { id },
      data: { name, description: description || null },
    });
    res.json(collection);
  } catch (err) {
    next(err);
  }
});

// POST /api/collections/:id/prompts
router.post('/:id/prompts', async (req, res, next) => {
  try {
    const collectionId = req.params.id;
    const { promptId } = req.body;
    await prisma.collection.update({
      where: { id: collectionId },
      data: {
        prompts: { connect: [{ id: promptId }] }
      }
    });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/collections/:id/prompts/:promptId
router.delete('/:id/prompts/:promptId', async (req, res, next) => {
  try {
    const collectionId = req.params.id;
    const promptId = req.params.promptId;
    await prisma.collection.update({
      where: { id: collectionId },
      data: {
        prompts: { disconnect: [{ id: promptId }] }
      }
    });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/collections/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.collection.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
