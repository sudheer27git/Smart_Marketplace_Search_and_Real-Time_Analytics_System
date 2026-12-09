import { Router } from 'express';
import { getDashboard } from '../services/sessionService.js';
import Event from '../models/Event.js';
const router = Router();
router.get('/overview', async (_req, res, next) => { try { res.json(await getDashboard()); } catch (error) { next(error); } });
router.get('/events/recent', async (req, res, next) => { try { const items = await Event.find().sort({ timestamp: -1 }).limit(Math.min(50, Number(req.query.limit) || 10)).lean(); res.json(items); } catch (error) { next(error); } });
export default router;
