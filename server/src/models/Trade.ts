import mongoose, { Schema, Document } from 'mongoose';

export interface ITrade extends Document {
    symbol: string;
    type: 'BUY' | 'SELL';
    price: number;
    qty: number;
    traderId: mongoose.Types.ObjectId;
    status: 'EXECUTED' | 'PENDING' | 'REJECTED';
    timestamp: Date;
    traceId: string;
    alpacaOrderId?: string;
}

const TradeSchema: Schema = new Schema({
    symbol: { type: String, required: true },
    type: { type: String, enum: ['BUY', 'SELL'], required: true },
    price: { type: Number, required: true },
    qty: { type: Number, required: true },
    traderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['EXECUTED', 'PENDING', 'REJECTED'], default: 'PENDING' },
    timestamp: { type: Date, default: Date.now },
    traceId: { type: String, required: true },
    alpacaOrderId: { type: String }
});

export default mongoose.model<ITrade>('Trade', TradeSchema);
