import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { alpacaService } from '../services/alpaca.service';

export const getMarketData = async (req: AuthRequest, res: Response) => {
    try {
        const { symbol, timeframe } = req.query;
        if (!symbol) return res.status(400).json({ message: 'Symbol is required' });

        let startDate: Date | undefined;
        // If timeframe is '1Min' or '15Min' (which we use for Live), fetch only today's data
        if (timeframe === '1Min' || timeframe === '15Min') {
            const today = new Date();
            today.setHours(0, 0, 0, 0); // Start of today
            startDate = today;
        }

        const bars = await alpacaService.getBars(symbol as string, (timeframe as string) || '1Day', 200, startDate);

        const formattedData = bars.map((bar: any) => {
            // Handle both lowercase (standard SDK) and capitalized (raw API) keys
            const t = bar.t || bar.Timestamp;
            const o = bar.o || bar.OpenPrice;
            const h = bar.h || bar.HighPrice;
            const l = bar.l || bar.LowPrice;
            const c = bar.c || bar.ClosePrice;

            let timeVal: string | number = '';
            const isIntraday = timeframe && timeframe !== '1Day' && timeframe !== '1Week';

            if (isIntraday) {
                // Return Unix timestamp (seconds) for intraday
                if (typeof t === 'string') {
                    timeVal = new Date(t).getTime() / 1000;
                } else if (t instanceof Date) {
                    timeVal = t.getTime() / 1000;
                }
            } else {
                // Return YYYY-MM-DD string for daily/weekly
                if (typeof t === 'string') {
                    timeVal = t.split('T')[0];
                } else if (t instanceof Date) {
                    timeVal = t.toISOString().split('T')[0];
                }
            }

            return {
                time: timeVal,
                open: o,
                high: h,
                low: l,
                close: c,
            };
        });

        res.json(formattedData);
    } catch (error) {
        console.error('Market data error:', error);
        res.status(500).json({ message: 'Server error', error });
    }
};

export const getStocks = async (req: Request, res: Response) => {
    try {
        // Mock Stocks Data (In a real app, fetch from MarketStack/Alpaca)
        const stocks = [
            { symbol: 'AAPL', name: 'Apple Inc.', ltp: 185.50, change: 1.25, volume: '45.2M', high: 186.20, low: 184.10, category: 'Tech' },
            { symbol: 'TSLA', name: 'Tesla Inc.', ltp: 245.30, change: -0.85, volume: '98.5M', high: 248.00, low: 242.50, category: 'Tech' },
            { symbol: 'MSFT', name: 'Microsoft Corp.', ltp: 375.10, change: 0.45, volume: '22.1M', high: 376.50, low: 373.20, category: 'Tech' },
            { symbol: 'AMZN', name: 'Amazon.com Inc.', ltp: 145.80, change: 2.10, volume: '33.4M', high: 146.50, low: 143.80, category: 'Tech' },
            { symbol: 'GOOGL', name: 'Alphabet Inc.', ltp: 138.20, change: -0.30, volume: '18.9M', high: 139.40, low: 137.50, category: 'Tech' },
            { symbol: 'BTC', name: 'Bitcoin', ltp: 42000.00, change: 5.20, volume: '12.5B', high: 42500.00, low: 41000.00, category: 'Crypto' },
            { symbol: 'ETH', name: 'Ethereum', ltp: 2200.00, change: 3.10, volume: '8.2B', high: 2250.00, low: 2150.00, category: 'Crypto' },
            { symbol: 'SPX', name: 'S&P 500', ltp: 4700.00, change: 0.10, volume: 'N/A', high: 4720.00, low: 4680.00, category: 'Indices' },
        ];
        res.json(stocks);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};
