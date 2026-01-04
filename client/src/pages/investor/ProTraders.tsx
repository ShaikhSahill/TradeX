import { useEffect, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import axios from 'axios';
import { TrendingUp, Shield, CheckCircle } from 'lucide-react';

interface Trader {
    id: string;
    alias: string;
    rank: number;
    successRate: number;
    profitProbability: number;
    riskScore: 'Low' | 'Medium' | 'High';
}

const ProTraders = () => {
    const [traders, setTraders] = useState<Trader[]>([]);
    const [selectedTraders, setSelectedTraders] = useState<string[]>(() => {
        const saved = localStorage.getItem('selectedTraders');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('selectedTraders', JSON.stringify(selectedTraders));
    }, [selectedTraders]);

    useEffect(() => {
        const fetchTraders = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('http://localhost:5000/api/investor/pro-traders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTraders(res.data);
            } catch (error) {
                console.error('Failed to fetch traders', error);
            }
        };
        fetchTraders();
    }, []);

    const toggleSelection = (id: string) => {
        if (selectedTraders.includes(id)) {
            setSelectedTraders(selectedTraders.filter(tid => tid !== id));
        } else {
            if (selectedTraders.length < 5) {
                setSelectedTraders([...selectedTraders, id]);
            }
        }
    };

    const [showModal, setShowModal] = useState(false);

    const handleAnalysis = () => {
        setShowModal(true);
    };

    const handleAction = (type: 'AUTO' | 'SUGGESTIONS') => {
        // Here you would typically call an API to save the preference
        console.log(`Selected action: ${type} for traders: ${selectedTraders.join(', ')}`);
        alert(`Preference saved: ${type === 'AUTO' ? 'Auto Execution' : 'Get Suggestions'} enabled for selected traders.`);
        setShowModal(false);
        // Selection is NOT cleared, so traders remain marked
    };

    return (
        <DashboardLayout role="investor" title="Top Pro Traders">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-white">Discover Top Traders</h2>
                    <p className="text-gray-400">Select up to 5 traders to analyze and copy.</p>
                </div>
                <button
                    onClick={handleAnalysis}
                    disabled={selectedTraders.length === 0}
                    className={`px-6 py-3 rounded-lg font-bold transition-all ${selectedTraders.length > 0
                        ? 'bg-primary hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        }`}
                >
                    Confirm ({selectedTraders.length})
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {traders.map((trader) => (
                    <div
                        key={trader.id}
                        className={`group relative bg-card rounded-xl border transition-all duration-200 overflow-hidden ${selectedTraders.includes(trader.id)
                            ? 'border-primary ring-1 ring-primary shadow-lg shadow-primary/10'
                            : 'border-gray-800 hover:border-gray-700'
                            }`}
                    >
                        {/* Rank Badge */}
                        <div className="absolute top-0 right-0 bg-darker px-3 py-1 rounded-bl-xl border-b border-l border-gray-800 text-xs font-bold text-gray-400">
                            #{trader.rank}
                        </div>

                        {/* Marked Badge */}
                        {selectedTraders.includes(trader.id) && (
                            <div className="absolute top-0 left-0 bg-primary px-3 py-1 rounded-br-xl text-xs font-bold text-white shadow-lg">
                                MARKED
                            </div>
                        )}

                        <div className="p-6">
                            <div className="flex items-center space-x-4 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-lg font-bold text-white shadow-lg">
                                    {trader.alias.substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{trader.alias}</h3>
                                    <p className="text-xs text-gray-500">Tech & Pharma Specialist</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-dark p-3 rounded-lg">
                                    <p className="text-xs text-gray-400 mb-1">Success Rate</p>
                                    <div className="flex items-center space-x-1 text-emerald-500">
                                        <CheckCircle size={14} />
                                        <span className="font-bold">{trader.successRate.toFixed(1)}%</span>
                                    </div>
                                </div>
                                <div className="bg-dark p-3 rounded-lg">
                                    <p className="text-xs text-gray-400 mb-1">Risk Score</p>
                                    <div className="flex items-center space-x-1 text-blue-500">
                                        <Shield size={14} />
                                        <span className="font-bold">{trader.riskScore}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-between text-sm mb-4">
                                <div className="flex items-center space-x-2 text-gray-400">
                                    <TrendingUp size={16} className="text-primary" />
                                    <span>AI Probability: <span className="text-white font-bold">{trader.profitProbability}%</span></span>
                                </div>
                            </div>

                            <button
                                onClick={() => toggleSelection(trader.id)}
                                className={`w-full py-2 rounded-lg font-bold transition-all ${selectedTraders.includes(trader.id)
                                    ? 'bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/50'
                                    : 'bg-primary/10 text-primary hover:bg-primary hover:text-white border border-primary/50'
                                    }`}
                            >
                                {selectedTraders.includes(trader.id) ? 'Unselect Trader' : 'Select Trader'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Analysis Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-card border border-gray-800 rounded-2xl max-w-md w-full p-6 relative animate-in fade-in zoom-in duration-200">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white"
                        >
                            ✕
                        </button>

                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                <TrendingUp size={32} />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">Analysis Complete</h3>
                            <p className="text-gray-400">
                                We've analyzed your selected traders. How would you like to proceed with the generated signals?
                            </p>
                        </div>

                        <div className="space-y-4">
                            <button
                                onClick={() => handleAction('AUTO')}
                                className="w-full bg-gradient-to-r from-primary to-emerald-600 hover:from-emerald-600 hover:to-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all flex items-center justify-center space-x-2 group"
                            >
                                <CheckCircle className="group-hover:scale-110 transition-transform" />
                                <span>Enable Auto Execution</span>
                            </button>

                            <button
                                onClick={() => handleAction('SUGGESTIONS')}
                                className="w-full bg-dark border border-gray-700 hover:border-primary text-gray-300 hover:text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center space-x-2"
                            >
                                <Shield />
                                <span>Get Suggestions Only</span>
                            </button>
                        </div>

                        <p className="text-xs text-center text-gray-500 mt-6">
                            Preferences will be stored for future signals from these traders.
                        </p>
                    </div>
                </div>
            )}
        </DashboardLayout>
    );
};

export default ProTraders;
