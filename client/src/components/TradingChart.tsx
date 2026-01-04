import { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, CandlestickSeries, type ISeriesApi } from 'lightweight-charts';
import axios from 'axios';
import { useMarketStore } from '../store/marketStore';
import { io } from 'socket.io-client';

const TradingChart = () => {
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const candlestickSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
    const { selectedSymbol } = useMarketStore();
    const [chartData, setChartData] = useState([]);
    const [timeframe, setTimeframe] = useState('Live');

    const fetchMarketData = async (sym: string, tf: string) => {
        try {
            const token = localStorage.getItem('token');
            // Map UI timeframe to API timeframe
            // Live -> 1Min (for better live granularity), 1D -> 1Day
            const apiTimeframe = tf === 'Live' ? '1Min' : '1Day';

            const res = await axios.get(`http://localhost:5000/api/market/data?symbol=${sym}&timeframe=${apiTimeframe}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.data && res.data.length > 0) {
                setChartData(res.data);
            } else {
                generateMockData(tf);
            }
        } catch (error) {
            console.error('Failed to fetch market data, using mock data', error);
            generateMockData(tf);
        }
    };

    const generateMockData = (tf: string) => {
        const data = [];
        let price = 150 + Math.random() * 50;
        const now = new Date();

        if (tf === 'Live') {
            let time = Math.floor(now.getTime() / 1000) - 100 * 15 * 60;
            for (let i = 0; i < 100; i++) {
                const open = price;
                const close = price + (Math.random() - 0.5) * 2;
                const high = Math.max(open, close) + Math.random() * 1;
                const low = Math.min(open, close) - Math.random() * 1;

                data.push({
                    time: time,
                    open,
                    high,
                    low,
                    close,
                });

                time += 15 * 60;
                price = close;
            }
        } else {
            let time = Math.floor(now.getTime() / 1000) - 100 * 24 * 60 * 60;
            for (let i = 0; i < 100; i++) {
                const open = price;
                const close = price + (Math.random() - 0.5) * 5;
                const high = Math.max(open, close) + Math.random() * 2;
                const low = Math.min(open, close) - Math.random() * 2;

                const dateStr = new Date(time * 1000).toISOString().split('T')[0];

                data.push({
                    time: dateStr,
                    open,
                    high,
                    low,
                    close,
                });

                time += 24 * 60 * 60;
                price = close;
            }
        }
        setChartData(data as any);
    };

    // Initial Data Fetch
    useEffect(() => {
        fetchMarketData(selectedSymbol, timeframe);
    }, [selectedSymbol, timeframe]);

    // Socket Connection for Real-time Updates
    useEffect(() => {
        if (timeframe !== 'Live') return;

        const socket = io('http://localhost:5000');

        socket.on('connect', () => {
            console.log('Connected to socket for market data');
            socket.emit('subscribe_market', selectedSymbol);
        });

        socket.on('market_update', (bar: any) => {
            if (candlestickSeriesRef.current) {
                // Alpaca bar format: { Timestamp, OpenPrice, HighPrice, LowPrice, ClosePrice, ... }
                // Ensure we handle both raw Alpaca keys and potential normalized keys
                const time = bar.Timestamp ? new Date(bar.Timestamp).getTime() / 1000 : (bar.t ? new Date(bar.t).getTime() / 1000 : Date.now() / 1000);
                const open = bar.OpenPrice || bar.o;
                const high = bar.HighPrice || bar.h;
                const low = bar.LowPrice || bar.l;
                const close = bar.ClosePrice || bar.c;

                if (open && high && low && close) {
                    const update: any = {
                        time,
                        open,
                        high,
                        low,
                        close,
                    };
                    candlestickSeriesRef.current.update(update);
                }
            }
        });

        return () => {
            socket.emit('unsubscribe_market', selectedSymbol);
            socket.disconnect();
        };
    }, [selectedSymbol, timeframe]);

    // Chart Initialization
    useEffect(() => {
        if (!chartContainerRef.current) return;

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { type: ColorType.Solid, color: '#1F2937' },
                textColor: '#D1D5DB',
            },
            grid: {
                vertLines: { color: '#374151' },
                horzLines: { color: '#374151' },
            },
            width: chartContainerRef.current.clientWidth,
            height: 400,
            timeScale: {
                timeVisible: true,
                secondsVisible: false,
            },
        });

        const series = chart.addSeries(CandlestickSeries, {
            upColor: '#10B981',
            downColor: '#EF4444',
            borderVisible: false,
            wickUpColor: '#10B981',
            wickDownColor: '#EF4444',
        });

        candlestickSeriesRef.current = series;

        if (chartData.length > 0) {
            series.setData(chartData);
            chart.timeScale().fitContent();
        }

        const handleResize = () => {
            if (chartContainerRef.current) {
                chart.applyOptions({ width: chartContainerRef.current.clientWidth });
            }
        };

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            chart.remove();
            candlestickSeriesRef.current = null;
        };
    }, [chartData]);

    return (
        <div className="bg-card rounded-lg p-4 shadow-lg border border-gray-800">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center space-x-4">
                    <h3 className="text-lg font-semibold text-white">{selectedSymbol} • {timeframe}</h3>
                    {timeframe === 'Live' && (
                        <span className="flex items-center text-xs text-emerald-500 animate-pulse">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1"></span>
                            Real-time
                        </span>
                    )}
                </div>
                <div className="flex space-x-2">
                    {['Live', '1D'].map(tf => (
                        <button
                            key={tf}
                            onClick={() => setTimeframe(tf)}
                            className={`px-3 py-1 text-xs font-medium rounded transition-colors ${timeframe === tf
                                ? 'bg-primary text-white'
                                : 'bg-dark text-gray-400 hover:bg-gray-700 hover:text-white'
                                }`}
                        >
                            {tf}
                        </button>
                    ))}
                </div>
            </div>
            <div ref={chartContainerRef} className="w-full h-[400px]" />
        </div>
    );
};

export default TradingChart;
