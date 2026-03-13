const express = require('express');
const router = express.Router();
const multer = require('multer');
const Prompt = require('../models/Prompt');
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 6 * 1024 * 1024 } });

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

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
    hasExampleImage: !!obj.exampleImageData,
    exampleImageUrl: obj.exampleImageData ? `/api/prompts/${obj.id}/image` : obj.exampleImageUrl,
    exampleImageData: undefined,
    exampleImageMimeType: undefined,
  };
}

// GET /api/prompts
router.get('/', async (req, res, next) => {
  try {
    const { search, categoryId, tagId, favorite, sort } = req.query;

    const where = {};
    if (search) {
      const re = new RegExp(escapeRegex(search), 'i');
      where.$or = [
        { title: re },
        { promptText: re },
        { notes: re },
      ];
    }
    if (categoryId) where.categoryId = categoryId;
    if (favorite === 'true') where.isFavorite = true;
    if (tagId) {
      where.tagIds = tagId;
    }

    const orderBy = sort === 'rating'
      ? { rating: -1 }
      : sort === 'usage'
        ? { usageCount: -1 }
        : { createdAt: -1 };

    const prompts = await Prompt.find(where)
      .sort(orderBy)
      .populate('categoryId')
      .populate('tagIds');
    const formattedPrompts = prompts.map(normalizePrompt);
    res.json(formattedPrompts);
  } catch (err) {
    next(err);
  }
});

// GET /api/prompts/:id
router.get('/:id', async (req, res, next) => {
  try {
    const prompt = await Prompt.findById(req.params.id)
      .populate('categoryId')
      .populate('tagIds')
      .populate('parentId');
    if (!prompt) return res.status(404).json({ error: 'Prompt not found' });

    const variations = await Prompt.find({ parentId: req.params.id })
      .populate('categoryId')
      .populate('tagIds');

    const formattedPrompt = {
      ...normalizePrompt(prompt),
      variations: variations.map(normalizePrompt),
      parent: normalizePrompt(prompt.parentId),
    };
    res.json(formattedPrompt);
  } catch (err) {
    next(err);
  }
});

// GET /api/prompts/:id/image
router.get('/:id/image', async (req, res, next) => {
  try {
    const prompt = await Prompt.findById(req.params.id).select('exampleImageData exampleImageMimeType');
    if (!prompt || !prompt.exampleImageData) return res.status(404).json({ error: 'Image not found' });
    res.setHeader('Content-Type', prompt.exampleImageMimeType || 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(prompt.exampleImageData);
  } catch (err) {
    next(err);
  }
});

// POST /api/prompts
router.post('/', async (req, res, next) => {
  try {
    const { title, promptText, categoryId, notes, exampleImageUrl, isFavorite, tagIds, parentId, rating } = req.body;
    const prompt = await Prompt.create({
      title,
      promptText,
      categoryId: categoryId || null,
      notes: notes || null,
      exampleImageUrl: exampleImageUrl || null,
      isFavorite: !!isFavorite,
      rating: rating ? parseInt(rating, 10) : null,
      parentId: parentId || null,
      tagIds: Array.isArray(tagIds) ? tagIds : [],
    });
    const populated = await Prompt.findById(prompt.id)
      .populate('categoryId')
      .populate('tagIds');
    const formattedPrompt = normalizePrompt(populated);
    res.status(201).json(formattedPrompt);
  } catch (err) {
    next(err);
  }
});

// PUT /api/prompts/:id
router.put('/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    const { title, promptText, categoryId, notes, exampleImageUrl, isFavorite, tagIds, rating } = req.body;

    const existing = await Prompt.findById(id);
    if (!existing) return res.status(404).json({ error: 'Prompt not found' });

    await Prompt.findByIdAndUpdate(id, {
      title,
      promptText,
      categoryId: categoryId || null,
      notes: notes || null,
      exampleImageUrl: exampleImageUrl || null,
      isFavorite: isFavorite !== undefined ? isFavorite : undefined,
      rating: rating !== undefined ? parseInt(rating, 10) : undefined,
      tagIds: Array.isArray(tagIds) ? tagIds : [],
    });
    const prompt = await Prompt.findById(id)
      .populate('categoryId')
      .populate('tagIds');
    const formattedPrompt = normalizePrompt(prompt);
    res.json(formattedPrompt);
  } catch (err) {
    next(err);
  }
});

// POST /api/prompts/:id/image
router.post('/:id/image', upload.single('image'), async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
    const prompt = await Prompt.findByIdAndUpdate(
      id,
      {
        exampleImageData: req.file.buffer,
        exampleImageMimeType: req.file.mimetype,
        exampleImageUrl: null,
      },
      { new: true }
    )
      .populate('categoryId')
      .populate('tagIds');
    if (!prompt) return res.status(404).json({ error: 'Prompt not found' });
    res.json(normalizePrompt(prompt));
  } catch (err) {
    next(err);
  }
});

// DELETE /api/prompts/:id/image
router.delete('/:id/image', async (req, res, next) => {
  try {
    const prompt = await Prompt.findByIdAndUpdate(
      req.params.id,
      { exampleImageData: null, exampleImageMimeType: null, exampleImageUrl: null },
      { new: true }
    )
      .populate('categoryId')
      .populate('tagIds');
    if (!prompt) return res.status(404).json({ error: 'Prompt not found' });
    res.json(normalizePrompt(prompt));
  } catch (err) {
    next(err);
  }
});

// PATCH /api/prompts/:id/favorite
router.patch('/:id/favorite', async (req, res, next) => {
  try {
    const id = req.params.id;
    const existing = await Prompt.findById(id);
    if (!existing) return res.status(404).json({ error: 'Not found' });
    const updated = await Prompt.findByIdAndUpdate(
      id,
      { isFavorite: !existing.isFavorite },
      { new: true }
    )
      .populate('categoryId')
      .populate('tagIds');
    res.json(normalizePrompt(updated));
  } catch (err) {
    next(err);
  }
});

// PATCH /api/prompts/:id/use
router.patch('/:id/use', async (req, res, next) => {
  try {
    const id = req.params.id;
    const prompt = await Prompt.findByIdAndUpdate(
      id,
      { $inc: { usageCount: 1 } },
      { new: true }
    )
      .populate('categoryId')
      .populate('tagIds');
    if (!prompt) return res.status(404).json({ error: 'Not found' });
    res.json(normalizePrompt(prompt));
  } catch (err) {
    next(err);
  }
});

// DELETE /api/prompts/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const id = req.params.id;
    await Prompt.findByIdAndDelete(id);
    const Collection = require('../models/Collection');
    await Collection.updateMany(
      { promptIds: id },
      { $pull: { promptIds: id } }
    );
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
