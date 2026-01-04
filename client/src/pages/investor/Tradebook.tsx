import DashboardLayout from '../../components/DashboardLayout';
import { useEffect, useState } from 'react';

const InvestorTradebook = () => {
    const [trades, setTrades] = useState<any[]>([]);

    useEffect(() => {
        // Fetch trade history (mocked for now, replace with actual API call)
        const fetchTrades = async () => {
            try {
                // const token = localStorage.getItem('token');
                // const res = await axios.get('http://localhost:5000/api/investor/trades', {
                //     headers: { Authorization: `Bearer ${token}` }
                // });
                // setTrades(res.data);

                // Mock Data
                setTrades([
                    { id: 'ORD-101', symbol: 'NVDA', side: 'BUY', qty: 10, price: 485.20, status: 'EXECUTED', time: '10:15:00', type: 'COPIED', trader: 'TrendGuru' },
                    { id: 'ORD-102', symbol: 'TSLA', side: 'SELL', qty: 5, price: 242.50, status: 'EXECUTED', time: '11:30:00', type: 'MANUAL', trader: 'Self' },
                    { id: 'ORD-103', symbol: 'AAPL', side: 'BUY', qty: 20, price: 188.00, status: 'PENDING', time: '12:45:00', type: 'COPIED', trader: 'AlphaSeeker' },
                    { id: 'ORD-104', symbol: 'AMD', side: 'BUY', qty: 15, price: 115.50, status: 'REJECTED', time: '13:20:00', type: 'MANUAL', trader: 'Self' },
                ]);
            } catch (error) {
                console.error('Failed to fetch trades', error);
            }
        };

        fetchTrades();
    }, []);

    return (
        <DashboardLayout role="investor" title="Tradebook & History">
            <div className="bg-card rounded-xl border border-gray-800 overflow-hidden">
                <div className="p-6 border-b border-gray-800">
                    <h2 className="text-lg font-semibold text-white">Trade Execution History</h2>
                    <p className="text-sm text-gray-400">View all your manual trades and auto-executed copy trades.</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-400">
                        <thead className="bg-dark text-gray-200 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Time</th>
                                <th className="px-6 py-4">Order ID</th>
                                <th className="px-6 py-4">Symbol</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Side</th>
                                <th className="px-6 py-4">Qty</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Executed By</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {trades.length === 0 ? (
                                <tr>
                                    <td colSpan={9} className="px-6 py-4 text-center text-gray-500">No trades found</td>
                                </tr>
                            ) : (
                                trades.map((trade) => (
                                    <tr key={trade.id} className="hover:bg-gray-800/50 transition-colors">
                                        <td className="px-6 py-4">{trade.time}</td>
                                        <td className="px-6 py-4 font-mono text-xs">{trade.id}</td>
                                        <td className="px-6 py-4 font-bold text-white">{trade.symbol}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${trade.type === 'COPIED' ? 'bg-purple-500/10 text-purple-400' : 'bg-blue-500/10 text-blue-400'}`}>
                                                {trade.type}
                                            </span>
                                        </td>
                                        <td className={`px-6 py-4 font-bold ${trade.side === 'BUY' ? 'text-emerald-500' : 'text-red-500'}`}>
                                            {trade.side}
                                        </td>
                                        <td className="px-6 py-4">{trade.qty}</td>
                                        <td className="px-6 py-4">${trade.price.toFixed(2)}</td>
                                        <td className="px-6 py-4 text-white">{trade.trader}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${trade.status === 'EXECUTED' ? 'bg-emerald-500/10 text-emerald-500' :
                                                trade.status === 'REJECTED' ? 'bg-red-500/10 text-red-500' :
                                                    'bg-yellow-500/10 text-yellow-500'
                                                }`}>
                                                {trade.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default InvestorTradebook;
