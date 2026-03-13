const express = require('express');
const router = express.Router();
const Collection = require('../models/Collection');
const Prompt = require('../models/Prompt');

function normalizePrompt(doc) {
  if (!doc) return null;
  const obj = doc.toJSON ? doc.toJSON() : doc;
  const category = obj.categoryId && obj.categoryId.name ? obj.categoryId : null;
  const categoryId = obj.categoryId && obj.categoryId.id ? obj.categoryId.id : obj.categoryId || null;
  const tagIds = Array.isArray(obj.tagIds)
    ? obj.tagIds.map(t => (t && t.id ? t.id : t))
    : [];
  const tags = Array.isArray(obj.tagIds)
    ? obj.tagIds.map(t => ({ tag: t, tagId: t.id }))
    : [];
  const parentId = obj.parentId && obj.parentId.id ? obj.parentId.id : obj.parentId || null;

  return {
    ...obj,
    category,
    categoryId,
    parentId,
    tagIds,
    tags,
  };
}

// GET /api/collections
router.get('/', async (req, res, next) => {
  try {
    const collections = await Collection.find().sort({ createdAt: -1 });
    const formatted = await Promise.all(
      collections.map(async (c) => {
        const promptIds = c.promptIds || [];
        const prompts = await Prompt.find({ _id: { $in: promptIds.slice(0, 3) } })
          .populate('categoryId');
        return {
          ...c.toJSON(),
          _count: { prompts: promptIds.length },
          prompts: prompts.map(p => ({ prompt: normalizePrompt(p) })),
        };
      })
    );
    res.json(formatted);
  } catch (err) {
    next(err);
  }
});

// GET /api/collections/:id
router.get('/:id', async (req, res, next) => {
  try {
    const collection = await Collection.findById(req.params.id);
    if (!collection) return res.status(404).json({ error: 'Collection not found' });
    const promptIds = collection.promptIds || [];
    const prompts = await Prompt.find({ _id: { $in: promptIds } })
      .populate('categoryId')
      .populate('tagIds');

    const promptById = new Map(prompts.map(p => [p.id, p]));
    const orderedPrompts = promptIds.map(id => promptById.get(id.toString())).filter(Boolean);

    const formattedCollection = {
      ...collection.toJSON(),
      prompts: orderedPrompts.map(p => ({ prompt: normalizePrompt(p) })),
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
    const collection = await Collection.create({
      name,
      description: description || null,
      promptIds: Array.isArray(promptIds) ? promptIds : [],
    });
    res.status(201).json({
      ...collection.toJSON(),
      _count: { prompts: (collection.promptIds || []).length },
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/collections/:id
router.put('/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const { name, description } = req.body;
    const collection = await Collection.findByIdAndUpdate(
      id,
      { name, description: description || null },
      { new: true }
    );
    if (!collection) return res.status(404).json({ error: 'Collection not found' });
    res.json(collection.toJSON());
  } catch (err) {
    next(err);
  }
});

// POST /api/collections/:id/prompts
router.post('/:id/prompts', async (req, res, next) => {
  try {
    const collectionId = req.params.id;
    const { promptId } = req.body;
    const collection = await Collection.findByIdAndUpdate(
      collectionId,
      { $addToSet: { promptIds: promptId } },
      { new: true }
    );
    if (!collection) return res.status(404).json({ error: 'Collection not found' });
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
    const collection = await Collection.findByIdAndUpdate(
      collectionId,
      { $pull: { promptIds: promptId } },
      { new: true }
    );
    if (!collection) return res.status(404).json({ error: 'Collection not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/collections/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await Collection.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
