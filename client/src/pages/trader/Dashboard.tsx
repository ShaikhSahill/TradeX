import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import TradingChart from '../../components/TradingChart';
import PlaceOrder from '../../components/PlaceOrder';
import axios from 'axios';
import { DollarSign, TrendingUp, Users, Activity } from 'lucide-react';

const TraderDashboard = () => {
    const [stats, setStats] = useState<{
        balance: number;
        holdings: any[];
        recentTrades: any[];
    }>({
        balance: 0,
        holdings: [],
        recentTrades: []
    });

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/trader/dashboard', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(res.data);
            } catch (error) {
                console.error('Failed to fetch dashboard', error);
            }
        };
        fetchDashboard();
    }, []);

    return (
        <DashboardLayout role="trader" title="Trader Dashboard">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-card p-6 rounded-xl border border-gray-800">
                    <p className="text-gray-400 text-sm mb-1">Account Balance</p>
                    <div className="flex justify-between items-center">
                        <h3 className="text-2xl font-bold text-white">${stats.balance.toLocaleString()}</h3>
                        <DollarSign className="text-primary" size={24} />
                    </div>
                </div>
                <div className="bg-card p-6 rounded-xl border border-gray-800">
                    <p className="text-gray-400 text-sm mb-1">Win Rate</p>
                    <div className="flex justify-between items-center">
                        <h3 className="text-2xl font-bold text-emerald-500">68.5%</h3>
                        <Activity className="text-emerald-500" size={24} />
                    </div>
                </div>
                <div className="bg-card p-6 rounded-xl border border-gray-800">
                    <p className="text-gray-400 text-sm mb-1">Profit Factor</p>
                    <div className="flex justify-between items-center">
                        <h3 className="text-2xl font-bold text-white">2.4</h3>
                        <TrendingUp className="text-blue-500" size={24} />
                    </div>
                </div>
                <div className="bg-card p-6 rounded-xl border border-gray-800">
                    <p className="text-gray-400 text-sm mb-1">Active Followers</p>
                    <div className="flex justify-between items-center">
                        <h3 className="text-2xl font-bold text-white">1,240</h3>
                        <Users className="text-purple-500" size={24} />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <TradingChart />

                    {/* Current Holdings */}
                    <div className="bg-card rounded-xl border border-gray-800 overflow-hidden">
                        <div className="p-6 border-b border-gray-800">
                            <h3 className="text-lg font-semibold text-white">Current Holdings</h3>
                        </div>
                        <table className="w-full text-left text-sm text-gray-400">
                            <thead className="bg-dark text-gray-200 uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-3">Symbol</th>
                                    <th className="px-6 py-3">Qty</th>
                                    <th className="px-6 py-3">Avg Price</th>
                                    <th className="px-6 py-3">LTP</th>
                                    <th className="px-6 py-3">P&L</th>
                                    <th className="px-6 py-3">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {stats.holdings.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-4 text-center text-gray-500">No active holdings</td>
                                    </tr>
                                ) : (
                                    stats.holdings.map((holding: any) => (
                                        <tr key={holding.symbol} className="hover:bg-gray-800/50">
                                            <td className="px-6 py-4 font-medium text-white">{holding.symbol}</td>
                                            <td className="px-6 py-4">{holding.qty}</td>
                                            <td className="px-6 py-4">${holding.avgPrice.toFixed(2)}</td>
                                            <td className="px-6 py-4">${holding.currentPrice.toFixed(2)}</td>
                                            <td className={`px-6 py-4 font-bold ${holding.pnl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                                                {holding.pnl >= 0 ? '+' : ''}${holding.pnl.toFixed(2)}
                                            </td>
                                            <td className="px-6 py-4">
                                                <button className="text-red-500 hover:text-red-400 font-medium text-xs border border-red-500/30 px-2 py-1 rounded hover:bg-red-500/10">SELL</button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Sidebar: Place Order */}
                <div className="lg:col-span-1">
                    <PlaceOrder balance={stats.balance} />
                </div>
            </div>
        </DashboardLayout>
    );
};

export default TraderDashboard;
