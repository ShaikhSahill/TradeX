import { Request, Response } from 'express';
import User from '../models/User';
import Trade from '../models/Trade';
import { AuthRequest } from '../middleware/auth.middleware';
import { io } from '../index';
import { alpacaService } from '../services/alpaca.service';

export const getDashboard = async (req: AuthRequest, res: Response) => {
    try {
        const userId = req.user?.id;
        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ message: 'User not found' });

        // Fetch real data from Alpaca
        const account = await alpacaService.getAccount();
        const positions = await alpacaService.getPositions();
        const orders = await alpacaService.getOrders('all', 5); // Fetch recent 5 orders

        res.json({
            balance: parseFloat(account.cash),
            buyingPower: parseFloat(account.buying_power),
            equity: parseFloat(account.equity),
            holdings: positions.map((p: any) => ({
                symbol: p.symbol,
                qty: parseInt(p.qty),
                avgPrice: parseFloat(p.avg_entry_price),
                currentPrice: parseFloat(p.current_price),
                marketValue: parseFloat(p.market_value),
                pnl: parseFloat(p.unrealized_pl)
            })),
            recentTrades: orders.map((o: any) => ({
                _id: o.id,
                symbol: o.symbol,
                type: o.side,
                qty: parseInt(o.qty),
                price: o.filled_avg_price ? parseFloat(o.filled_avg_price) : (o.limit_price ? parseFloat(o.limit_price) : 0),
                timestamp: o.created_at,
                status: o.status
            }))
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).json({ message: 'Server error', error });
    }
};

export const getOrders = async (req: AuthRequest, res: Response) => {
    try {
        const orders = await alpacaService.getOrders('all', 100);
        res.json(orders.map((o: any) => ({
            id: o.id,
            symbol: o.symbol,
            side: o.side,
            qty: parseInt(o.qty),
            price: o.filled_avg_price ? parseFloat(o.filled_avg_price) : (o.limit_price ? parseFloat(o.limit_price) : 0),
            status: o.status.toUpperCase(),
            time: new Date(o.created_at).toLocaleString()
        })));
    } catch (error) {
        console.error('Orders error:', error);
        res.status(500).json({ message: 'Server error', error });
    }
};

export const placeOrder = async (req: AuthRequest, res: Response) => {
    try {
        const { symbol, type, side, qty, price } = req.body;
        const userId = req.user?.id;

        // Place order on Alpaca
        const alpacaOrder = await alpacaService.placeOrder(
            symbol,
            qty,
            side.toLowerCase(),
            type.toLowerCase(),
            'day',
            price
        );

        const trade = new Trade({
            symbol,
            type: side,
            price: price || 0, // Market orders might not have price immediately, update later via webhook or execution
            qty,
            traderId: userId,
            status: 'PENDING', // Alpaca order is pending initially
            traceId: `TRACE-${Date.now()}`,
            alpacaOrderId: alpacaOrder.id
        });
        await trade.save();

        // Emit event
        io.emit('trader_trade_event', {
            type: 'trader_trade_event',
            payload: trade,
            trace_id: trade.traceId,
            ts: new Date().toISOString()
        });

        res.status(201).json({ trade, alpacaOrder });
    } catch (error) {
        console.error('Order placement error:', error);
        res.status(500).json({ message: 'Server error', error });
    }
};

export const getMarketData = async (req: AuthRequest, res: Response) => {
    try {
        const { symbol, timeframe } = req.query;
        if (!symbol) return res.status(400).json({ message: 'Symbol is required' });

        const bars = await alpacaService.getBars(symbol as string, (timeframe as string) || '1Day', 200);

        const formattedData = bars.map((bar: any) => {
            // Handle both lowercase (standard SDK) and capitalized (raw API) keys
            const t = bar.t || bar.Timestamp;
            const o = bar.o || bar.OpenPrice;
            const h = bar.h || bar.HighPrice;
            const l = bar.l || bar.LowPrice;
            const c = bar.c || bar.ClosePrice;

            let timeStr = '';
            if (typeof t === 'string') {
                timeStr = t.split('T')[0];
            } else if (t instanceof Date) {
                timeStr = t.toISOString().split('T')[0];
            }
            return {
                time: timeStr,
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
