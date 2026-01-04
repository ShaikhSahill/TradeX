import http from 'http';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import app from './app';
import { config } from './config/env';

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: config.clientUrl,
        credentials: true
    }
});

import { alpacaService } from './services/alpaca.service';

// Alpaca Stream Setup
const stream = alpacaService.dataStream;

stream.onConnect(() => {
    console.log('Connected to Alpaca Stream');
});

stream.onError((err: any) => {
    console.error('Alpaca Stream Error:', err);
});

stream.onStockBar((bar: any) => {
    // Emit to room matching the symbol
    io.to(bar.Symbol).emit('market_update', bar);
});

stream.connect();

// Socket.IO connection handler
io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    socket.on('subscribe_market', (symbol: string) => {
        if (!symbol) return;
        socket.join(symbol);
        console.log(`Client ${socket.id} subscribed to ${symbol}`);
        stream.subscribeForBars([symbol]);
    });

    socket.on('unsubscribe_market', (symbol: string) => {
        if (!symbol) return;
        socket.leave(symbol);
        console.log(`Client ${socket.id} unsubscribed from ${symbol}`);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Connect to MongoDB and start server
const startServer = async () => {
    try {
        await mongoose.connect(config.mongoUri);
        console.log('Connected to MongoDB');

        server.listen(config.port, () => {
            console.log(`Server running on port ${config.port}`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

export { io };
