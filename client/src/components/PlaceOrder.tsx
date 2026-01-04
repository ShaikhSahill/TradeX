import { useState } from 'react';
import { Search } from 'lucide-react';
import axios from 'axios';
import { useMarketStore } from '../store/marketStore';
import toast from 'react-hot-toast';

const PlaceOrder = ({ balance }: { balance?: number }) => {
    const [orderType, setOrderType] = useState('MARKET');
    const [productType, setProductType] = useState('MIS');
    const [side, setSide] = useState<'BUY' | 'SELL'>('BUY');
    const [symbol, setSymbol] = useState('');
    const [qty, setQty] = useState(1);
    const [price, setPrice] = useState('');
    const [loading, setLoading] = useState(false);
    const { setSelectedSymbol } = useMarketStore();

    const handleOrder = async () => {
        if (!symbol || !qty) return toast.error('Please enter symbol and quantity');

        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/trader/order', {
                symbol: symbol.toUpperCase(),
                type: orderType,
                side,
                qty: Number(qty),
                price: price ? Number(price) : undefined
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success(`Order placed successfully: ${side} ${qty} ${symbol}`);
        } catch (error: any) {
            toast.error('Order failed: ' + (error.response?.data?.message || error.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-card rounded-xl border border-gray-800 p-6 h-fit">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Place Order</h3>
                <span className="text-xs bg-blue-500/10 text-blue-400 px-2 py-1 rounded border border-blue-500/20">
                    Margin Available: ${balance !== undefined ? balance.toLocaleString() : '0.00'}
                </span>
            </div>

            {/* Symbol Search */}
            <div className="relative mb-6">
                <input
                    type="text"
                    placeholder="Search Symbol (e.g. AAPL)"
                    value={symbol}
                    onChange={e => {
                        const val = e.target.value.toUpperCase();
                        setSymbol(val);
                        if (val.length >= 2) setSelectedSymbol(val);
                    }}
                    className="w-full bg-dark border border-gray-700 rounded-lg py-3 px-4 pl-10 text-white focus:outline-none focus:border-primary"
                />
                <Search className="absolute left-3 top-3.5 text-gray-500" size={18} />
            </div>

            {/* Buy/Sell Toggle */}
            <div className="flex mb-6 bg-dark rounded-lg p-1">
                <button
                    onClick={() => setSide('BUY')}
                    className={`flex-1 py-2 rounded-md font-bold transition-all ${side === 'BUY' ? 'bg-emerald-500 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    BUY
                </button>
                <button
                    onClick={() => setSide('SELL')}
                    className={`flex-1 py-2 rounded-md font-bold transition-all ${side === 'SELL' ? 'bg-red-500 text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    SELL
                </button>
            </div>

            {/* Product Type */}
            <div className="mb-4">
                <label className="block text-xs text-gray-400 mb-2">Product</label>
                <div className="flex space-x-2">
                    {['MIS', 'CNC', 'NRML'].map(type => (
                        <button
                            key={type}
                            onClick={() => setProductType(type)}
                            className={`flex-1 py-2 text-sm rounded border ${productType === type
                                ? 'border-primary text-primary bg-primary/10'
                                : 'border-gray-700 text-gray-400 hover:border-gray-600'
                                }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Order Type */}
            <div className="mb-6">
                <label className="block text-xs text-gray-400 mb-2">Order Type</label>
                <div className="flex space-x-2">
                    {['MARKET', 'LIMIT', 'SL', 'SL-M'].map(type => (
                        <button
                            key={type}
                            onClick={() => setOrderType(type)}
                            className={`flex-1 py-2 text-xs rounded border ${orderType === type
                                ? 'border-primary text-primary bg-primary/10'
                                : 'border-gray-700 text-gray-400 hover:border-gray-600'
                                }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Quantity & Price */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-xs text-gray-400 mb-2">Quantity</label>
                    <input
                        type="number"
                        value={qty}
                        onChange={e => setQty(Number(e.target.value))}
                        className="w-full bg-dark border border-gray-700 rounded p-2 text-white focus:border-primary outline-none"
                    />
                </div>
                <div>
                    <label className="block text-xs text-gray-400 mb-2">Price</label>
                    <input
                        type="number"
                        disabled={orderType === 'MARKET'}
                        placeholder="0.00"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        className="w-full bg-dark border border-gray-700 rounded p-2 text-white focus:border-primary outline-none disabled:opacity-50"
                    />
                </div>
            </div>

            {/* Submit Button */}
            <button
                onClick={handleOrder}
                disabled={loading}
                className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${side === 'BUY' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-red-500 hover:bg-red-600'
                    } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                {loading ? 'Processing...' : `${side} ${symbol || 'STOCK'}`}
            </button>
        </div>
    );
};

export default PlaceOrder;
