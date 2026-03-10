const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

// GET /api/prompts
router.get('/', async (req, res, next) => {
  try {
    const { search, categoryId, tagId, favorite, sort } = req.query;

    const where = {};
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { promptText: { contains: search, mode: 'insensitive' } },
        { notes: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (categoryId) where.categoryId = categoryId;
    if (favorite === 'true') where.isFavorite = true;
    if (tagId) {
      where.tagIds = { has: tagId };
    }

    const orderBy = sort === 'rating' ? { rating: 'desc' } : sort === 'usage' ? { usageCount: 'desc' } : { createdAt: 'desc' };

    const prompts = await prisma.prompt.findMany({
      where,
      orderBy,
      include: {
        category: true,
        tags: true,
      },
    });
    const formattedPrompts = prompts.map(p => ({
      ...p,
      tags: p.tags?.map(t => ({ tag: t })) || [],
    }));
    res.json(formattedPrompts);
  } catch (err) {
    next(err);
  }
});

// GET /api/prompts/:id
router.get('/:id', async (req, res, next) => {
  try {
    const prompt = await prisma.prompt.findUnique({
      where: { id: req.params.id },
      include: {
        category: true,
        tags: true,
        variations: {
          include: { category: true, tags: true },
        },
        parent: {
          include: { category: true },
        },
      },
    });
    if (!prompt) return res.status(404).json({ error: 'Prompt not found' });
    const formattedPrompt = {
      ...prompt,
      tags: prompt.tags?.map(t => ({ tag: t })) || [],
      variations: prompt.variations?.map(v => ({
        ...v,
        tags: v.tags?.map(t => ({ tag: t })) || [],
      })) || [],
    };
    res.json(formattedPrompt);
  } catch (err) {
    next(err);
  }
});

// POST /api/prompts
router.post('/', async (req, res, next) => {
  try {
    const { title, promptText, categoryId, notes, exampleImageUrl, isFavorite, tagIds, parentId, rating } = req.body;
    const prompt = await prisma.prompt.create({
      data: {
        title,
        promptText,
        categoryId: categoryId || null,
        notes: notes || null,
        exampleImageUrl: exampleImageUrl || null,
        isFavorite: isFavorite || false,
        rating: rating ? parseInt(rating) : null,
        parentId: parentId || null,
        tags: tagIds && tagIds.length > 0
          ? { connect: tagIds.map(id => ({ id })) }
          : undefined,
      },
      include: {
        category: true,
        tags: true,
      },
    });
    const formattedPrompt = {
      ...prompt,
      tags: prompt.tags?.map(t => ({ tag: t })) || [],
    };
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

    const prompt = await prisma.prompt.update({
      where: { id },
      data: {
        title,
        promptText,
        categoryId: categoryId || null,
        notes: notes || null,
        exampleImageUrl: exampleImageUrl || null,
        isFavorite: isFavorite !== undefined ? isFavorite : undefined,
        rating: rating !== undefined ? parseInt(rating) : undefined,
        tags: tagIds && tagIds.length > 0
          ? { set: tagIds.map(id => ({ id })) }
          : { set: [] },
      },
      include: {
        category: true,
        tags: true,
      },
    });
    const formattedPrompt = {
      ...prompt,
      tags: prompt.tags?.map(t => ({ tag: t })) || [],
    };
    res.json(formattedPrompt);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/prompts/:id/favorite
router.patch('/:id/favorite', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await prisma.prompt.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Not found' });
    const prompt = await prisma.prompt.update({
      where: { id },
      data: { isFavorite: !existing.isFavorite },
    });
    res.json(prompt);
  } catch (err) {
    next(err);
  }
});

// PATCH /api/prompts/:id/use
router.patch('/:id/use', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const prompt = await prisma.prompt.update({
      where: { id },
      data: { usageCount: { increment: 1 } },
    });
    res.json(prompt);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/prompts/:id
router.delete('/:id', async (req, res, next) => {
  try {
    await prisma.prompt.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
