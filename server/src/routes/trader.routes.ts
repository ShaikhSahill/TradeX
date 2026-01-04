import { Router } from 'express';
import { getDashboard, placeOrder, getMarketData, getOrders } from '../controllers/trader.controller';
import { authenticate, requireRole } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);
router.use(requireRole('trader'));

router.get('/dashboard', getDashboard);
router.get('/orders', getOrders);
router.post('/order', placeOrder);
router.get('/market-data', getMarketData);

export default router;
