import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import TradingChart from '../../components/TradingChart';
import axios from 'axios';
import { TrendingUp, TrendingDown, DollarSign, Activity, Brain, AlertTriangle, ArrowRight } from 'lucide-react';

const InvestorDashboard = () => {
    const [stats, setStats] = useState({
        balance: 0,
        pnl: 0,
        activeCopiedTraders: [],
        alerts: [],
        copiedTrades: []
    });

    const [aiData, setAiData] = useState<any>({
        signals: [],
        sentiment: { status: 'Neutral', score: 50 },
        risks: []
    });

    useEffect(() => {
        // Fetch dashboard data
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/investor/dashboard', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(res.data);
            } catch (error) {
                console.error('Failed to fetch dashboard data', error);
            }
        };

        const fetchAiSignals = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/investor/ai-signals', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setAiData(res.data);
            } catch (error) {
                console.error('Failed to fetch AI signals', error);
            }
        };

        fetchDashboard();
        fetchAiSignals();
    }, []);

    return (
        <DashboardLayout role="investor" title="Follower Dashboard">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-card p-6 rounded-xl border border-gray-800 flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm mb-1">Total Balance</p>
                        <h3 className="text-2xl font-bold text-white">${stats.balance.toLocaleString()}</h3>
                    </div>
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                        <DollarSign size={24} />
                    </div>
                </div>

                <div className="bg-card p-6 rounded-xl border border-gray-800 flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm mb-1">Net P&L</p>
                        <h3 className={`text-2xl font-bold ${stats.pnl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                            {stats.pnl >= 0 ? '+' : ''}{stats.pnl.toLocaleString()}
                        </h3>
                    </div>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stats.pnl >= 0 ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
                        {stats.pnl >= 0 ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
                    </div>
                </div>

                <div className="bg-card p-6 rounded-xl border border-gray-800 flex items-center justify-between">
                    <div>
                        <p className="text-gray-400 text-sm mb-1">Active Copied Traders</p>
                        <h3 className="text-2xl font-bold text-white">{stats.activeCopiedTraders.length}</h3>
                    </div>
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-500">
                        <Activity size={24} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart Area */}
                <div className="lg:col-span-2 space-y-8">
                    <TradingChart />

                    {/* Copied Trades Table */}
                    <div className="bg-card rounded-xl border border-gray-800 overflow-hidden">
                        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                            <h3 className="text-lg font-semibold text-white">Live Copied Trades</h3>
                            <span className="text-xs text-emerald-500 animate-pulse">● Live Updates</span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-400">
                                <thead className="bg-dark text-gray-200 uppercase text-xs">
                                    <tr>
                                        <th className="px-6 py-3">Symbol</th>
                                        <th className="px-6 py-3">Type</th>
                                        <th className="px-6 py-3">Entry</th>
                                        <th className="px-6 py-3">Current</th>
                                        <th className="px-6 py-3">P&L</th>
                                        <th className="px-6 py-3">Trader</th>
                                        <th className="px-6 py-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-800">
                                    {stats.copiedTrades.length === 0 ? (
                                        <tr>
                                            <td colSpan={7} className="px-6 py-4 text-center text-gray-500">No active trades</td>
                                        </tr>
                                    ) : (
                                        stats.copiedTrades.map((trade: any) => (
                                            <tr key={trade.id} className="hover:bg-gray-800/50 transition-colors">
                                                <td className="px-6 py-4 font-medium text-white">{trade.symbol}</td>
                                                <td className={`px-6 py-4 ${trade.type === 'BUY' ? 'text-emerald-500' : 'text-red-500'}`}>{trade.type}</td>
                                                <td className="px-6 py-4">${trade.entry.toFixed(2)}</td>
                                                <td className="px-6 py-4">${trade.current.toFixed(2)}</td>
                                                <td className={`px-6 py-4 ${trade.pnl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                                    {trade.pnl >= 0 ? '+' : ''}${trade.pnl.toFixed(2)}
                                                </td>
                                                <td className="px-6 py-4 text-blue-400">{trade.trader}</td>
                                                <td className="px-6 py-4">
                                                    <button className="text-red-500 hover:text-red-400 font-medium text-xs border border-red-500/30 px-2 py-1 rounded hover:bg-red-500/10 transition-colors">
                                                        EXIT
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar Widgets */}
                <div className="space-y-6">
                    {/* Active Traders List */}
                    <div className="bg-card rounded-xl border border-gray-800 p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Active Traders</h3>
                        <div className="space-y-4">
                            {stats.activeCopiedTraders.length === 0 ? (
                                <p className="text-sm text-gray-500">No active traders</p>
                            ) : (
                                stats.activeCopiedTraders.map((trader: any) => (
                                    <div key={trader.id} className="flex items-center justify-between p-3 bg-dark rounded-lg border border-gray-700">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                                                {trader.avatar}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-white">{trader.alias}</p>
                                                <p className={`text-xs ${trader.pnl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                                    {trader.pnl >= 0 ? '+' : ''}{trader.pnl}% this week
                                                </p>
                                            </div>
                                        </div>
                                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* AI Market Analysis Widget (Replaces Alerts) */}
                    <div className="bg-card rounded-xl border border-gray-800 p-6">
                        <div className="flex items-center space-x-2 mb-4">
                            <Brain className="text-indigo-400" size={20} />
                            <h3 className="text-lg font-semibold text-white">AI Market Signals</h3>
                        </div>

                        <div className="space-y-4">
                            {aiData.signals.slice(0, 3).map((signal: any) => (
                                <div key={signal.id} className="bg-dark rounded-lg border border-gray-700 p-4 hover:border-indigo-500/50 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center space-x-2">
                                            <span className="font-bold text-white">{signal.symbol}</span>
                                            <span className="text-xs text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">{signal.type}</span>
                                        </div>
                                        <span className="text-xs font-bold text-indigo-400">{signal.confidence}% Conf.</span>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2 mb-3">
                                        <div>
                                            <p className="text-[10px] text-gray-500">Entry</p>
                                            <p className="text-xs font-medium text-gray-300">{signal.entry}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] text-gray-500">Target</p>
                                            <p className="text-xs font-medium text-emerald-500">{signal.target}</p>
                                        </div>
                                    </div>

                                    <button className="w-full flex items-center justify-center space-x-1 bg-primary/10 hover:bg-primary text-primary hover:text-white py-1.5 rounded text-xs font-bold transition-colors">
                                        <span>Execute</span>
                                        <ArrowRight size={12} />
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-800">
                            <div className="flex justify-between items-center text-xs">
                                <span className="text-gray-500">Market Sentiment</span>
                                <span className={`font-bold ${aiData.sentiment.status === 'Bullish' ? 'text-emerald-500' : 'text-red-500'}`}>
                                    {aiData.sentiment.status} ({aiData.sentiment.score}/100)
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default InvestorDashboard;
