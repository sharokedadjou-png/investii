'use client';

import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';

export default function TransactionsPage() {
  const { transactions, clients } = useApp();

  const enrichedTransactions = useMemo(() => transactions.map((tx) => ({
    ...tx,
    client: clients.find((c) => c.id === tx.clientId),
  })), [transactions, clients]);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Transactions</h1>
          <p className="text-gray-400 mt-2 max-w-2xl">
            Toutes les transactions clients sont consignées ici : investissements, paiements de bills et retraits.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-700 bg-gray-900 shadow-xl">
          <table className="min-w-full divide-y divide-slate-700 text-sm text-left">
            <thead className="bg-slate-950 text-slate-400 uppercase tracking-[0.2em] text-xs">
              <tr>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Montant</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950">
              {enrichedTransactions.length > 0 ? enrichedTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-900">
                  <td className="px-6 py-4">{tx.client?.name || 'Anonyme'}</td>
                  <td className="px-6 py-4 capitalize">{tx.type}</td>
                  <td className="px-6 py-4">${tx.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs ${tx.status === 'completed' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-yellow-500/15 text-yellow-300'}`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-400">{new Date(tx.timestamp).toLocaleString()}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-500">Aucune transaction disponible pour le moment.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}