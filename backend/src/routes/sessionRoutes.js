import { Router } from 'express';
import { runSession } from '../services/sessionService.js';
const router = Router();
router.get('/:id', async (req, res, next) => { try { res.json(await runSession(req.params.id)); } catch (error) { next(error); } });
export default router;
