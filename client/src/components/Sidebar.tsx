import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, List, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const Sidebar = ({ role }: { role: 'investor' | 'trader' }) => {
    const location = useLocation();
    const logout = useAuthStore(state => state.logout);

    const investorLinks = [
        { path: '/dashboard/follower', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/dashboard/follower/pro-traders', icon: Users, label: 'Pro Traders' },
        { path: '/dashboard/follower/marketwatch', icon: List, label: 'Marketwatch' },
        { path: '/dashboard/follower/tradebook', icon: List, label: 'Tradebook' },
    ];

    const traderLinks = [
        { path: '/dashboard/trader', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/dashboard/trader/tradebook', icon: List, label: 'Tradebook' },
    ];

    const links = role === 'investor' ? investorLinks : traderLinks;

    return (
        <div className="w-64 bg-card border-r border-gray-800 flex flex-col h-screen fixed left-0 top-0">
            <div className="p-6 border-b border-gray-800">
                <h1 className="text-2xl font-bold text-primary tracking-wider">TradeX</h1>
                <span className="text-xs text-gray-500 uppercase tracking-widest">{role === 'investor' ? 'Investor' : 'Pro Trader'}</span>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 ${isActive
                                ? 'bg-primary/10 text-primary border-l-4 border-primary'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                        >
                            <Icon size={20} />
                            <span className="font-medium">{link.label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <button
                    onClick={logout}
                    className="flex items-center space-x-3 p-3 text-gray-400 hover:text-red-500 hover:bg-red-500/10 w-full rounded-lg transition-colors"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
