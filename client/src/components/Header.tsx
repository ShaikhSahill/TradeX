import { Bell, Search, User } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useMarketStore } from '../store/marketStore';
import { useState } from 'react';

const Header = ({ title }: { title: string }) => {
    const { user } = useAuthStore();
    const { setSelectedSymbol } = useMarketStore();
    const [search, setSearch] = useState('');

    const handleSearch = () => {
        if (search) {
            setSelectedSymbol(search.toUpperCase());
            setSearch('');
        }
    };

    return (
        <header className="h-16 bg-card border-b border-gray-800 flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-10">
            <h2 className="text-xl font-semibold text-white">{title}</h2>

            <div className="flex items-center space-x-6">
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search stocks..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        className="bg-dark border border-gray-700 rounded-full py-1.5 px-4 pl-10 text-sm focus:outline-none focus:border-primary w-64 text-gray-300"
                    />
                    <Search className="absolute left-3 top-2 text-gray-500 cursor-pointer" size={16} onClick={handleSearch} />
                </div>

                <div className="flex items-center space-x-4">
                    <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                        <Bell size={20} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                    </button>

                    <div className="flex items-center space-x-3 pl-4 border-l border-gray-700">
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-medium text-white">{user?.email}</p>
                            <p className="text-xs text-gray-500">{user?.alias || user?.role}</p>
                        </div>
                        <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                            <User size={18} />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
