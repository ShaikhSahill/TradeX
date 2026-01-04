import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import axios from 'axios';

const Tradebook = () => {
    const [trades, setTrades] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/trader/orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTrades(res.data);
            } catch (error) {
                console.error('Failed to fetch orders', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    return (
        <DashboardLayout role="trader" title="Tradebook">
            <div className="bg-card rounded-xl border border-gray-800 overflow-hidden">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-dark text-gray-200 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Time</th>
                            <th className="px-6 py-4">Order ID</th>
                            <th className="px-6 py-4">Symbol</th>
                            <th className="px-6 py-4">Side</th>
                            <th className="px-6 py-4">Qty</th>
                            <th className="px-6 py-4">Price</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {loading ? (
                            <tr>
                                <td colSpan={7} className="px-6 py-4 text-center text-gray-500">Loading orders...</td>
                            </tr>
                        ) : trades.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="px-6 py-4 text-center text-gray-500">No orders found</td>
                            </tr>
                        ) : (
                            trades.map((trade: any) => (
                                <tr key={trade.id} className="hover:bg-gray-800/50 transition-colors">
                                    <td className="px-6 py-4">{trade.time}</td>
                                    <td className="px-6 py-4 font-mono text-xs">{trade.id}</td>
                                    <td className="px-6 py-4 font-bold text-white">{trade.symbol}</td>
                                    <td className={`px-6 py-4 font-bold ${trade.side === 'buy' ? 'text-emerald-500' : 'text-red-500'}`}>
                                        {trade.side.toUpperCase()}
                                    </td>
                                    <td className="px-6 py-4">{trade.qty}</td>
                                    <td className="px-6 py-4">${trade.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${trade.status === 'FILLED' ? 'bg-emerald-500/10 text-emerald-500' :
                                            trade.status === 'REJECTED' || trade.status === 'CANCELED' ? 'bg-red-500/10 text-red-500' :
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
        </DashboardLayout>
    );
};

export default Tradebook;
