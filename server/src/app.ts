import express from 'express';
import cors from 'cors';
import { config } from './config/env';

import authRoutes from './routes/auth.routes';
import investorRoutes from './routes/investor.routes';
import traderRoutes from './routes/trader.routes';
import marketRoutes from './routes/market.routes';

const app = express();

app.use(cors({
    origin: config.clientUrl,
    credentials: true
}));
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/investor', investorRoutes);
app.use('/api/trader', traderRoutes);
app.use('/api/market', marketRoutes);

app.get('/', (req, res) => {
    res.send('TradeX API is running');
});

export default app;
