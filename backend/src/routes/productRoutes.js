import { Router } from 'express';
import Product from '../models/Product.js';
const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 12));
    const filter = {};
    if (req.query.category && req.query.category !== 'All') filter.category = req.query.category;
    if (req.query.inStock === 'true') filter.stock = { $gt: 0 };
    if (req.query.maxPrice && Number.isFinite(Number(req.query.maxPrice))) filter.price_inr = { $lt: Number(req.query.maxPrice) };
    if (req.query.q) filter.$or = [{ title: { $regex: req.query.q, $options: 'i' } }, { description: { $regex: req.query.q, $options: 'i' } }, { id: { $regex: req.query.q, $options: 'i' } }];
    const [items, total] = await Promise.all([Product.find(filter).sort({ id: 1 }).skip((page - 1) * limit).limit(limit).lean(), Product.countDocuments(filter)]);
    res.json({ items, page, limit, total, pages: Math.ceil(total / limit) });
  } catch (error) { next(error); }
});

router.get('/categories', async (_req, res, next) => {
  try { res.json(await Product.distinct('category')); } catch (error) { next(error); }
});

router.get('/:id', async (req, res, next) => {
  try { const product = await Product.findOne({ id: req.params.id }).lean(); if (!product) return res.status(404).json({ message: 'Product not found' }); res.json(product); } catch (error) { next(error); }
});
export default router;
