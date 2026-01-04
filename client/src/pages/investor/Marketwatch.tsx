import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import TradingChart from '../../components/TradingChart';
import { useMarketStore } from '../../store/marketStore';
import axios from 'axios';
import { Search, Plus, ArrowUp, ArrowDown, TrendingUp } from 'lucide-react';

const Marketwatch = () => {
    const [activeTab, setActiveTab] = useState('Watchlist 1');
    const [selectedStock, setSelectedStock] = useState<any>(null);
    const { setSelectedSymbol } = useMarketStore();
    const [stocks, setStocks] = useState<any[]>([]);

    useEffect(() => {
        const fetchStocks = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/market/stocks', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStocks(res.data);
            } catch (error) {
                console.error('Failed to fetch stocks', error);
            }
        };
        fetchStocks();
    }, []);

    const filteredStocks = activeTab === 'Watchlist 1' ? stocks : stocks.filter(s => s.category === activeTab);

    const handleStockSelect = (stock: any) => {
        setSelectedStock(stock);
        setSelectedSymbol(stock.symbol);
    };

    const handleTrade = (action: 'BUY' | 'SELL' | 'EXIT') => {
        if (!selectedStock) return;
        alert(`${action} order initiated for ${selectedStock.symbol} at $${selectedStock.ltp}`);
        // Here you would open a modal or call an API
    };

    return (
        <DashboardLayout role="investor" title="Marketwatch">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
                {/* Watchlist Sidebar */}
                <div className="lg:col-span-1 bg-card rounded-xl border border-gray-800 flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-gray-800">
                        <div className="relative mb-4">
                            <input
                                type="text"
                                placeholder="Search & Add"
                                className="w-full bg-dark border border-gray-700 rounded-lg py-2 px-4 pl-10 text-sm focus:outline-none focus:border-primary text-gray-300"
                            />
                            <Search className="absolute left-3 top-2.5 text-gray-500" size={16} />
                        </div>
                        <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
                            {['Watchlist 1', 'Tech', 'Crypto', 'Indices'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap transition-colors ${activeTab === tab
                                        ? 'bg-primary text-white'
                                        : 'bg-dark text-gray-400 hover:text-white'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                            <button className="px-2 py-1 text-gray-400 hover:text-white">
                                <Plus size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {filteredStocks.map((stock) => (
                            <div
                                key={stock.symbol}
                                onClick={() => handleStockSelect(stock)}
                                className={`p-4 border-b border-gray-800 cursor-pointer transition-colors group ${selectedStock?.symbol === stock.symbol ? 'bg-gray-800/80 border-l-4 border-l-primary' : 'hover:bg-gray-800/50'
                                    }`}
                            >
                                <div className="flex justify-between items-center mb-1">
                                    <span className={`font-bold ${selectedStock?.symbol === stock.symbol ? 'text-primary' : 'text-white'}`}>
                                        {stock.symbol}
                                    </span>
                                    <span className={`font-bold ${stock.change >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                        {stock.ltp.toFixed(2)}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center text-xs text-gray-500">
                                    <span>{stock.name}</span>
                                    <div className="flex items-center space-x-2">
                                        <span className={stock.change >= 0 ? 'text-emerald-500' : 'text-red-500'}>
                                            {stock.change > 0 ? '+' : ''}{stock.change}%
                                        </span>
                                        {stock.change >= 0 ? <ArrowUp size={12} className="text-emerald-500" /> : <ArrowDown size={12} className="text-red-500" />}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Chart/Details Area */}
                <div className="lg:col-span-3 bg-card rounded-xl border border-gray-800 p-6 flex flex-col">
                    {selectedStock ? (
                        <div className="h-full flex flex-col">
                            {/* Header */}
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h2 className="text-3xl font-bold text-white mb-1">{selectedStock.symbol}</h2>
                                    <p className="text-gray-400">{selectedStock.name}</p>
                                </div>
                                <div className="text-right">
                                    <div className={`text-3xl font-bold ${selectedStock.change >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                        ${selectedStock.ltp.toFixed(2)}
                                    </div>
                                    <div className={`flex items-center justify-end space-x-2 ${selectedStock.change >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                        {selectedStock.change >= 0 ? <ArrowUp size={20} /> : <ArrowDown size={20} />}
                                        <span className="font-bold text-lg">{selectedStock.change > 0 ? '+' : ''}{selectedStock.change}%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Chart Area */}
                            <div className="flex-1 mb-6">
                                <TradingChart />
                            </div>

                            {/* Action Buttons */}
                            <div className="grid grid-cols-3 gap-4">
                                <button
                                    onClick={() => handleTrade('BUY')}
                                    className="py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center space-x-2"
                                >
                                    <span>BUY</span>
                                    <ArrowUp size={20} />
                                </button>
                                <button
                                    onClick={() => handleTrade('SELL')}
                                    className="py-4 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-red-500/20 flex items-center justify-center space-x-2"
                                >
                                    <span>SELL</span>
                                    <ArrowDown size={20} />
                                </button>
                                <button
                                    onClick={() => handleTrade('EXIT')}
                                    className="py-4 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-bold text-lg transition-all border border-gray-600 hover:border-gray-500 flex items-center justify-center space-x-2"
                                >
                                    <span>EXIT POSITION</span>
                                </button>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-4 gap-4 mt-6">
                                <div className="bg-dark p-4 rounded-lg border border-gray-800">
                                    <p className="text-gray-500 text-xs mb-1">Volume</p>
                                    <p className="text-white font-bold">{selectedStock.volume}</p>
                                </div>
                                <div className="bg-dark p-4 rounded-lg border border-gray-800">
                                    <p className="text-gray-500 text-xs mb-1">Day High</p>
                                    <p className="text-emerald-500 font-bold">${selectedStock.high}</p>
                                </div>
                                <div className="bg-dark p-4 rounded-lg border border-gray-800">
                                    <p className="text-gray-500 text-xs mb-1">Day Low</p>
                                    <p className="text-red-500 font-bold">${selectedStock.low}</p>
                                </div>
                                <div className="bg-dark p-4 rounded-lg border border-gray-800">
                                    <p className="text-gray-500 text-xs mb-1">Market Cap</p>
                                    <p className="text-white font-bold">2.8T</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500">
                            <TrendingUp size={64} className="mb-4 opacity-20" />
                            <p className="text-lg">Select a stock to view chart and details</p>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Marketwatch;
