import { Router } from 'express';
import { getDashboard, getProTraders, getAISignals } from '../controllers/investor.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);
router.use(requireRole('investor'));

router.get('/dashboard', getDashboard);
router.get('/pro-traders', getProTraders);
router.get('/ai-signals', getAISignals);

export default router;
