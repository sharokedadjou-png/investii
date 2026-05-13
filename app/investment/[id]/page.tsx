'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import type { ApexOptions } from 'apexcharts';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';
import { TrendingUp, Wallet, Clock, CheckCircle } from 'lucide-react';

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

const billLevels = [
  {
    level: 1,
    amount: 250,
    title: 'Premier Bill Standard',
    description: 'Pour continuer l\'investissement, le client doit effectuer une transaction supplémentaire de 250$ afin d\'augmenter les bénéfices du compte.',
    icon: '📊',
    color: 'from-blue-600 to-cyan-600',
  },
  {
    level: 2,
    amount: 400,
    title: 'Deuxième Bill Premium',
    description: 'Le niveau premium nécessite un paiement supplémentaire de 400$ pour débloquer les gains avancés et l\'accès aux marchés prioritaires.',
    icon: '💎',
    color: 'from-purple-600 to-pink-600',
  },
  {
    level: 3,
    amount: 5000,
    title: 'Troisième Bill VIP Institutionnel',
    description: 'Le compte VIP institutionnel nécessite une activation de 5000$ pour accéder au marché international avec les meilleures conditions de trading.',
    icon: '👑',
    color: 'from-yellow-600 to-red-600',
  },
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
  const [activeBill, setActiveBill] = useState<number | null>(null);
  const [btcPrice, setBtcPrice] = useState(45234);
  const [ethPrice, setEthPrice] = useState(2567);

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
        setBtcPrice(prev => prev + (Math.random() - 0.5) * 200);
        setEthPrice(prev => prev + (Math.random() - 0.5) * 50);
      }, 1200);
      return () => clearInterval(interval);
    }
  }, [isRunning]);

  if (!client) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <p className="text-gray-400 text-lg">Client non trouvé</p>
        </div>
      </div>
    );
  }

  const profit = progress * 10;
  const timeRemaining = Math.max(0, (100 - progress) * 2);

  const handleStart = () => {
    setIsRunning(true);
    addNotification('Investissement lancé', 'info');
  };

  const handleBillContinue = (billAmount: number) => {
    addNotification(`Paiement de ${billAmount}$ effectué`, 'success');
    setProgress(0);
    setIsRunning(false);
    setActiveBill(null);
  };

  const chartOptions: ApexOptions = {
    chart: { type: 'candlestick', background: 'transparent' },
    xaxis: { categories: ['1', '2', '3', '4', '5', '6'], labels: { style: { colors: '#9ca3af' } } },
    yaxis: { labels: { style: { colors: '#9ca3af' } } },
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
    <div className="flex min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950">
      <Sidebar />
      
      <div className="flex-1 p-6 md:p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent flex items-center gap-3">
            <TrendingUp size={36} className="text-blue-400" />
            Investissement Live
          </h1>
          <p className="text-gray-400 mt-2">Suivi en temps réel de votre portefeuille</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Left Panel: Client Info */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 md:p-8 sticky top-6">
              {/* Client Photo */}
              <div className="mb-6">
                {client.photo ? (
                  <img
                    src={client.photo}
                    alt={client.name}
                    className="w-full h-48 md:h-56 rounded-2xl object-cover border-3 border-blue-400/50"
                  />
                ) : (
                  <div className="w-full h-48 md:h-56 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center text-white text-4xl font-bold">
                    {client.name[0]}
                  </div>
                )}
              </div>

              {/* Client Info */}
              <div className="space-y-3">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">{client.name}</h3>
                  <p className="text-sm text-blue-400 font-semibold mt-1">🟢 Statut: Actif</p>
                </div>

                <div className="space-y-2 bg-gray-800/50 rounded-xl p-4 border border-slate-700/30">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Pays</span>
                    <span className="text-white font-semibold">{client.country}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Téléphone</span>
                    <span className="text-white font-semibold text-sm">{client.phone}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">Email</span>
                    <span className="text-white font-semibold text-sm truncate">{client.email}</span>
                  </div>
                </div>

                {/* Investment Stats */}
                <div className="space-y-2 bg-blue-500/10 rounded-xl p-4 border border-blue-500/30">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">💰 Investi</span>
                    <span className="text-green-400 font-bold">${client.investmentAmount}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">📈 Profit</span>
                    <span className="text-blue-400 font-bold">${client.profit}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Panel: Trading Chart */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-semibold mb-4 flex items-center gap-2">
                <span className="text-2xl">📈</span>
                Trading BTC/USD
              </h3>

              {/* Chart */}
              <div className="mb-6">
                <Chart options={chartOptions} series={chartSeries} type="candlestick" height={250} />
              </div>

              {/* Prices */}
              <div className="space-y-3">
                <div className="bg-gray-800/50 rounded-xl p-4 border border-slate-700/30">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-400 font-semibold">BTC/USD</span>
                    <span className="text-green-400 text-lg font-bold">${btcPrice.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-green-400">↑ +2.5%</div>
                </div>

                <div className="bg-gray-800/50 rounded-xl p-4 border border-slate-700/30">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-400 font-semibold">ETH/USD</span>
                    <span className="text-green-400 text-lg font-bold">${ethPrice.toFixed(2)}</span>
                  </div>
                  <div className="text-xs text-green-400">↑ +1.8%</div>
                </div>

                <div className="bg-gray-800/50 rounded-xl p-4 border border-slate-700/30">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-gray-400 font-semibold">EUR/USD</span>
                    <span className="text-red-400 text-lg font-bold">1.0892</span>
                  </div>
                  <div className="text-xs text-red-400">↓ -0.3%</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Progress & Actions */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 md:p-8">
              <h3 className="text-lg md:text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                Progression
              </h3>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400 text-sm">Avancement</span>
                  <span className="text-blue-400 font-bold">{progress}%</span>
                </div>
                <div className="w-full bg-gray-700/50 rounded-full h-6 border border-slate-600 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-400 via-blue-400 to-cyan-400 rounded-full shadow-lg shadow-blue-500/50"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between bg-green-500/10 rounded-xl p-3 border border-green-500/30">
                  <div className="flex items-center gap-2">
                    <span>💵</span>
                    <span className="text-gray-400 text-sm">Profit</span>
                  </div>
                  <span className="text-green-400 font-bold text-lg">${profit}</span>
                </div>

                <div className="flex items-center justify-between bg-blue-500/10 rounded-xl p-3 border border-blue-500/30">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-blue-400" />
                    <span className="text-gray-400 text-sm">Temps restant</span>
                  </div>
                  <span className="text-blue-400 font-bold">{timeRemaining}s</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                {!isRunning && progress === 0 && (
                  <button
                    onClick={handleStart}
                    className="w-full px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl shadow-lg shadow-green-500/50 transition-all font-semibold hover:scale-105"
                  >
                    ▶ Lancer l'Investissement
                  </button>
                )}

                {isRunning && progress < 100 && (
                  <button
                    disabled
                    className="w-full px-4 py-3 bg-blue-600/50 rounded-xl font-semibold opacity-50 cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity }} className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full" />
                    En cours...
                  </button>
                )}

                <button
                  onClick={() => setShowWithdraw(true)}
                  className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-xl shadow-lg shadow-purple-500/50 transition-all font-semibold hover:scale-105 flex items-center justify-center gap-2"
                >
                  <Wallet size={18} />
                  Retirer des Fonds
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bill Modals */}
        <AnimatePresence>
          {progress >= 100 && activeBill === null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-slate-700/50 p-8 max-w-2xl w-full max-h-96 overflow-y-auto"
              >
                <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text">
                  🎯 Sélectionnez votre Plan d'Investissement
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {billLevels.map((bill) => (
                    <button
                      key={bill.level}
                      onClick={() => setActiveBill(bill.level)}
                      className={`p-4 md:p-6 rounded-2xl border-2 transition-all transform hover:scale-105 bg-gradient-to-br ${bill.color} text-white group`}
                    >
                      <div className="text-4xl mb-2">{bill.icon}</div>
                      <h4 className="font-bold text-lg mb-1">{bill.title}</h4>
                      <p className="text-3xl font-bold mb-3">${bill.amount}</p>
                      <p className="text-sm opacity-90 line-clamp-2">{bill.description}</p>
                      <div className="mt-3 text-xs font-semibold opacity-75">Cliquez pour continuer →</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeBill !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-slate-700/50 p-8 max-w-md w-full"
              >
                {billLevels.find(b => b.level === activeBill) && (
                  <>
                    <div className="text-center mb-6">
                      <div className="text-6xl mb-4">{billLevels.find(b => b.level === activeBill)?.icon}</div>
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {billLevels.find(b => b.level === activeBill)?.title}
                      </h3>
                      <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text mb-4">
                        ${billLevels.find(b => b.level === activeBill)?.amount}
                      </div>
                    </div>

                    <div className="bg-blue-500/10 rounded-xl p-4 mb-6 border border-blue-500/30">
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {billLevels.find(b => b.level === activeBill)?.description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <button
                        onClick={() => handleBillContinue(billLevels.find(b => b.level === activeBill)?.amount || 0)}
                        className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl shadow-lg shadow-green-500/50 transition-all font-semibold hover:scale-105 flex items-center justify-center gap-2"
                      >
                        <CheckCircle size={20} />
                        Continuer l'Investissement
                      </button>
                      <button
                        onClick={() => setActiveBill(null)}
                        className="w-full px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl transition-all font-semibold"
                      >
                        Fermer
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Withdrawal Modal */}
        <AnimatePresence>
          {showWithdraw && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl border border-slate-700/50 p-8 max-w-md w-full"
              >
                <h3 className="text-2xl font-bold mb-6 text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text">
                  💳 Retirer des Fonds
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Montant à retirer ($)</label>
                    <input
                      type="number"
                      placeholder="Ex: 500"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-300 mb-2">Méthode de retrait</label>
                    <select
                      value={withdrawMethod}
                      onChange={(e) => setWithdrawMethod(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-700/50 border border-slate-600 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">-- Sélectionner une méthode --</option>
                      {withdrawalMethods.map(method => (
                        <option key={method} value={method}>{method}</option>
                      ))}
                    </select>
                  </div>

                  <div className="bg-gray-800/50 rounded-xl p-3 border border-slate-700/30 text-sm text-gray-400">
                    <p className="mb-2">Frais de traitement:</p>
                    <div className="flex justify-between font-semibold text-white">
                      <span>Total à recevoir:</span>
                      <span>${Math.max(0, Number(withdrawAmount) * 0.98)}</span>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        if (withdrawAmount && withdrawMethod) {
                          addNotification(`Retrait de $${withdrawAmount} demandé`, 'success');
                          setShowWithdraw(false);
                          setWithdrawAmount('');
                          setWithdrawMethod('');
                        }
                      }}
                      className="flex-1 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl shadow-lg shadow-green-500/30 transition-all font-semibold hover:scale-105"
                    >
                      ✓ Confirmer
                    </button>
                    <button
                      onClick={() => setShowWithdraw(false)}
                      className="flex-1 px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl transition-all font-semibold"
                    >
                      Annuler
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}