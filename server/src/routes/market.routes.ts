import { Router } from 'express';
import { getMarketData, getStocks } from '../controllers/market.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/data', getMarketData);
router.get('/stocks', getStocks);

export default router;
