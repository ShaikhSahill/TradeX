import { Request, Response } from 'express';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth.middleware';

export const getDashboard = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Mock Data for Dashboard
        const activeCopiedTraders = [
            { id: '1', alias: 'TrendGuru', pnl: 12.5, avatar: 'TG' },
            { id: '2', alias: 'CryptoKing', pnl: -2.3, avatar: 'CK' },
            { id: '3', alias: 'AlphaSeeker', pnl: 5.8, avatar: 'AS' }
        ];

        const alerts = [
            { id: 1, message: 'TSLA crossed $250 resistance', time: '2 mins ago', type: 'warning' },
            { id: 2, message: 'New signal from MarketWizard', time: '15 mins ago', type: 'info' }
        ];

        const copiedTrades = [
            { id: 101, symbol: 'AAPL', type: 'BUY', entry: 185.50, current: 187.20, pnl: 170.00, trader: '@TrendGuru' },
            { id: 102, symbol: 'NVDA', type: 'BUY', entry: 480.00, current: 495.00, pnl: 1500.00, trader: '@AlphaSeeker' }
        ];

        res.json({
            balance: user.balance,
            pnl: 1250.50,
            activeCopiedTraders,
            alerts,
            copiedTrades
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const getProTraders = async (req: Request, res: Response) => {
    try {
        const traders = await User.find({ role: 'trader' }).select('alias _id');
        const tradersWithStats = traders.map(t => ({
            id: t._id,
            alias: t.alias,
            rank: Math.floor(Math.random() * 10) + 1,
            successRate: 75 + Math.random() * 20,
            profitProbability: 80 + Math.floor(Math.random() * 15),
            riskScore: ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)]
        }));
        res.json(tradersWithStats);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

export const getAISignals = async (req: Request, res: Response) => {
    try {
        // Mock AI Signals
        const signals = [
            {
                id: 1,
                symbol: 'NVDA',
                name: 'NVIDIA Corp.',
                confidence: 94,
                type: 'Strong Buy',
                entry: '$485 - $490',
                target: '$520.00',
                stopLoss: '$475.00',
                correlated: ['TrendGuru', 'MarketWizard']
            },
            {
                id: 2,
                symbol: 'AMD',
                name: 'Advanced Micro Devices',
                confidence: 88,
                type: 'Buy',
                entry: '$110 - $112',
                target: '$125.00',
                stopLoss: '$105.00',
                correlated: ['CryptoKing']
            },
            {
                id: 3,
                symbol: 'TSLA',
                name: 'Tesla Inc.',
                confidence: 82,
                type: 'Buy',
                entry: '$240 - $242',
                target: '$260.00',
                stopLoss: '$230.00',
                correlated: ['AlphaSeeker']
            }
        ];

        const sentiment = {
            status: 'Bullish',
            score: 78
        };

        const risks = [
            { type: 'High Volatility Alert', message: 'Tech sector showing abnormal volume spikes. Tighten stop losses.' },
            { type: 'Earnings Warning', message: 'Major bank earnings this week may affect financial stocks.' }
        ];

        res.json({ signals, sentiment, risks });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
