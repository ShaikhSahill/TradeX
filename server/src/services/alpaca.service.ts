import Alpaca from '@alpacahq/alpaca-trade-api';
import { config } from '../config/env';

class AlpacaService {
    private alpaca: any;

    constructor() {
        this.alpaca = new Alpaca({
            keyId: config.alpaca.keyId,
            secretKey: config.alpaca.secretKey,
            paper: config.alpaca.paper,
        });
    }

    get dataStream() {
        return this.alpaca.data_stream_v2;
    }

    async getAccount() {
        try {
            return await this.alpaca.getAccount();
        } catch (error) {
            console.error('Error fetching Alpaca account:', error);
            throw error;
        }
    }

    async getBars(symbol: string, timeframe: string = '1Day', limit: number = 200, startDate?: Date) {
        try {
            const bars = [];
            let start: Date;

            if (startDate) {
                start = startDate;
            } else {
                // Default logic if no start date provided
                start = new Date();
                if (timeframe === '1Day' || timeframe === '1Week') {
                    start.setFullYear(start.getFullYear() - 1);
                } else {
                    start.setDate(start.getDate() - 5);
                }
            }

            const startStr = start.toISOString();

            const resp = this.alpaca.getBarsV2(symbol, {
                timeframe,
                start: startStr,
            });

            for await (const bar of resp) {
                bars.push(bar);
            }

            // If specific start date requested (e.g. Today), return all bars from that time
            // Otherwise apply limit
            return startDate ? bars : bars.slice(-limit);
        } catch (error) {
            console.error(`Error fetching bars for ${symbol}:`, error);
            throw error;
        }
    }

    async placeOrder(symbol: string, qty: number, side: 'buy' | 'sell', type: 'market' | 'limit', timeInForce: 'day' | 'gtc' = 'day', limitPrice?: number) {
        try {
            const order = await this.alpaca.createOrder({
                symbol,
                qty,
                side,
                type,
                time_in_force: timeInForce,
                limit_price: limitPrice
            });
            return order;
        } catch (error) {
            console.error('Error placing order:', error);
            throw error;
        }
    }

    async getPositions() {
        try {
            return await this.alpaca.getPositions();
        } catch (error) {
            console.error('Error fetching positions:', error);
            throw error;
        }
    }

    async getOrders(status: 'open' | 'closed' | 'all' = 'all', limit: number = 50) {
        try {
            return await this.alpaca.getOrders({
                status,
                limit,
                direction: 'desc'
            });
        } catch (error) {
            console.error('Error fetching orders:', error);
            throw error;
        }
    }
}

export const alpacaService = new AlpacaService();
