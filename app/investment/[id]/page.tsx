'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import type { ApexOptions } from 'apexcharts';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

const withdrawalMethods = [
  'Virement bancaire',
  'Portefeuille Bitcoin',
  'Portefeuille Ethereum',
  'Mobile Money (Orange)',
  'Mobile Money (MTN)',
  'PayPal',
  'Western Union',
  'MoneyGram',
  'Skrill',
  'Neteller',
  'Virement SEPA',
  'Chèque',
  'Espèces',
  'Carte de crédit',
  'Apple Pay',
  'Google Pay',
  'Venmo',
  'Cash App',
  'Zelle',
  'Revolut',
  'Wise',
  'Stripe',
  'Coinbase',
  'Binance Pay',
];

export default function Investment() {
  const { id } = useParams();
  const { clients, investments, updateProgress, addNotification } = useApp();
  const client = clients.find(c => c.id === id);
  const investment = investments.find(i => i.clientId === id && i.isActive);

  const [progress, setProgress] = useState(investment?.progress || 0);
  const [isRunning, setIsRunning] = useState(false);
  const [chartData, setChartData] = useState([30, 40, 35, 50, 49, 60]);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawMethod, setWithdrawMethod] = useState('');

  useEffect(() => {
    if (isRunning && progress < 100) {
      const timer = setTimeout(() => {
        const newProgress = Math.min(progress + 5, 100);
        setProgress(newProgress);
        updateProgress(investment!.id, newProgress);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isRunning, progress, investment, updateProgress]);

  useEffect(() => {
    if (isRunning) {
      const interval = setInterval(() => {
        setChartData(prev => prev.map(() => Math.random() * 100));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isRunning]);

  if (!client) return <div>Client not found</div>;

  const profit = progress * 10; // simulate

  const handleStart = () => {
    setIsRunning(true);
    addNotification('Investissement lancé', 'info');
  };

  const handleBill = (amount: number) => {
    // Simulate payment
    setProgress(0);
    setIsRunning(false);
    addNotification(`Paiement de ${amount}$ effectué`, 'success');
  };

  const handleWithdraw = () => {
    if (withdrawAmount && withdrawMethod) {
      // call withdraw
      setShowWithdraw(false);
      setWithdrawAmount('');
      setWithdrawMethod('');
    }
  };

  const chartOptions: ApexOptions = {
    chart: { type: 'candlestick', background: 'transparent' },
    xaxis: { categories: ['1', '2', '3', '4', '5', '6'] },
    yaxis: { labels: { style: { colors: '#ffffff' } } },
    colors: ['#00ff00', '#ff0000'],
    theme: { mode: 'dark' },
  };

  const chartSeries = [{
    data: chartData.map((val, i) => ({
      x: i,
      y: [val - 5, val + 5, val - 2, val + 2],
    })),
  }];

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Investissement Live</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left */}
          <div className="bg-gray-800 p-6 rounded-lg">
            {client.photo && (
              <img src={client.photo} alt={client.name} className="w-16 h-16 rounded-full mb-4" />
            )}
            <h3 className="text-lg font-semibold">{client.name}</h3>
            <p>{client.country}</p>
            <p>{client.phone}</p>
            <p>Statut: Actif</p>
          </div>

          {/* Center */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Graphique Trading</h3>
            <Chart options={chartOptions} series={chartSeries} type="candlestick" height={300} />
            <div className="mt-4 text-center">
              <p>BTC: ${Math.random() * 100000}</p>
              <p>ETH: ${Math.random() * 5000}</p>
            </div>
          </div>

          {/* Right */}
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Progression</h3>
            <div className="w-full bg-gray-700 rounded-full h-4 mb-4">
              <motion.div
                className="bg-green-500 h-4 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              ></motion.div>
            </div>
            <p className="text-center text-xl font-bold">{progress}%</p>
            <p>Profit: ${profit}</p>
            <p>Temps restant: {Math.max(0, (100 - progress) * 2)}s</p>

            {!isRunning && progress === 0 && (
              <button onClick={handleStart} className="btn-primary mt-4 w-full">
                Lancer l'Investissement
              </button>
            )}

            {progress >= 100 && (
              <div className="mt-4">
                <button onClick={() => handleBill(250)} className="btn-success mb-2 w-full">
                  Premier Bill - 250$
                </button>
                <button onClick={() => handleBill(400)} className="btn-success mb-2 w-full">
                  Deuxième Bill - 400$
                </button>
                <button onClick={() => handleBill(5000)} className="btn-success w-full">
                  Troisième Bill - 5000$
                </button>
              </div>
            )}

            <button onClick={() => setShowWithdraw(true)} className="btn-danger mt-4 w-full">
              Retirer
            </button>
          </div>
        </div>

        {showWithdraw && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-gray-800 p-6 rounded-lg w-96">
              <h3 className="text-lg font-semibold mb-4">Retirer de l'argent</h3>
              <input
                type="number"
                placeholder="Montant"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg mb-4"
              />
              <select
                value={withdrawMethod}
                onChange={(e) => setWithdrawMethod(e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 text-white rounded-lg mb-4"
              >
                <option value="">Sélectionner méthode</option>
                {withdrawalMethods.map(method => (
                  <option key={method} value={method}>{method}</option>
                ))}
              </select>
              <div className="flex gap-4">
                <button onClick={handleWithdraw} className="btn-success flex-1">
                  Confirmer
                </button>
                <button onClick={() => setShowWithdraw(false)} className="btn-danger flex-1">
                  Annuler
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}