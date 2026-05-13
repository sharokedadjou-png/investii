'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';
import type { ApexOptions } from 'apexcharts';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const symbols = [
  { name: 'BTC', label: 'Bitcoin', color: '#f1c40f' },
  { name: 'ETH', label: 'Ethereum', color: '#5dade2' },
  { name: 'XRP', label: 'XRP', color: '#1abc9c' },
];

export default function TradingPage() {
  const { notifications } = useApp();
  const [priceData, setPriceData] = useState(symbols.map((item) => ({
    ...item,
    price: 0,
    change: 0,
  })));
  const [chartSeries, setChartSeries] = useState([{ name: 'Prix', data: [120, 125, 118, 130, 128, 135] }]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPriceData((prev) => prev.map((item) => {
        const change = Number((Math.random() * 4 - 2).toFixed(2));
        return {
          ...item,
          price: Number(Math.max(10, item.price + change).toFixed(2)),
          change,
        };
      }));
      setChartSeries([{ name: 'Prix', data: Array.from({ length: 6 }, () => Number((100 + Math.random() * 50).toFixed(2))) }]);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setPriceData((prev) => prev.map((item) => ({ ...item, price: Number((100 + Math.random() * 200).toFixed(2)) })));
  }, []);

  const chartOptions: ApexOptions = {
    chart: {
      toolbar: { show: false },
      background: 'transparent',
    },
    stroke: { curve: 'smooth', width: 3 },
    xaxis: {
      categories: ['00:00', '00:10', '00:20', '00:30', '00:40', '00:50'],
      labels: { style: { colors: '#ffffff' } },
    },
    yaxis: { labels: { style: { colors: '#ffffff' } } },
    colors: ['#22c55e'],
    theme: { mode: 'dark' },
    grid: { borderColor: '#334155' },
  };

  const totalVolume = useMemo(() => priceData.reduce((sum, item) => sum + item.price, 0).toFixed(2), [priceData]);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Trading Live</h1>
            <p className="text-gray-400 mt-2 max-w-xl">
              Dashboard de trading en temps réel avec mouvements de marché et indicateurs premium.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-950/80 border border-slate-700 p-4 shadow-xl">
            <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Volume total</p>
            <p className="text-3xl font-semibold mt-2 text-white">${totalVolume}</p>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              {priceData.map((item) => (
                <div key={item.name} className="bg-gray-900 border border-slate-700 rounded-3xl p-5 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className="text-2xl font-semibold">${item.price}</p>
                    </div>
                    <div className={`rounded-full px-3 py-1 text-sm ${item.change >= 0 ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'}`}>
                      {item.change >= 0 ? '+' : ''}{item.change}%
                    </div>
                  </div>
                  <div className="h-1 rounded-full bg-slate-800 overflow-hidden">
                    <div style={{ width: `${Math.min(100, Math.abs(item.change) * 20)}%` }} className="h-full bg-sky-500"></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-900 border border-slate-700 rounded-3xl p-6 shadow-xl">
              <h2 className="text-lg font-semibold mb-4">Indicateurs</h2>
              <div className="space-y-3 text-slate-300">
                <p>Marché BTC / ETH : Activité haussière modérée.</p>
                <p>Volatilité : 2.8%</p>
                <p>Signal : <span className="text-emerald-300">Achat</span></p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-slate-700 rounded-3xl p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-sky-300">Trend</p>
                <h2 className="text-2xl font-semibold">BTC / ETH Live</h2>
              </div>
              <span className="text-sm text-slate-400">En direct</span>
            </div>
            <Chart options={chartOptions} series={chartSeries} type="line" height={320} />
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-950 p-4 text-slate-300">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Prix actuel</p>
                <p className="mt-2 text-xl font-semibold">${priceData[0]?.price}</p>
              </div>
              <div className="rounded-2xl bg-slate-950 p-4 text-slate-300">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Momentum</p>
                <p className="mt-2 text-xl font-semibold">+{Number((Math.random() * 3).toFixed(2))}%</p>
              </div>
              <div className="rounded-2xl bg-slate-950 p-4 text-slate-300">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Volume</p>
                <p className="mt-2 text-xl font-semibold">{Number((Math.random() * 90 + 10).toFixed(0))}K</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}