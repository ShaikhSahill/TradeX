import dotenv from 'dotenv';

dotenv.config();

export const config = {
    port: process.env.PORT || 5000,
    mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/tradex',
    jwtSecret: process.env.JWT_SECRET || 'default_secret',
    redisHost: process.env.REDIS_HOST || 'localhost',
    redisPort: parseInt(process.env.REDIS_PORT || '6379'),
    clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
    alpaca: {
        keyId: process.env.ALPACA_KEY_ID || '',
        secretKey: process.env.ALPACA_SECRET_KEY || '',
        paper: process.env.ALPACA_PAPER === 'true',
    }
};
