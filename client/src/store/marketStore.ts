import { create } from 'zustand';

interface MarketStore {
    selectedSymbol: string;
    setSelectedSymbol: (symbol: string) => void;
}

export const useMarketStore = create<MarketStore>((set) => ({
    selectedSymbol: 'AAPL',
    setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),
}));
