'use client';

import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';

export default function InvestmentsPage() {
  const { clients, investments, startInvestment } = useApp();

  const activeInvestments = useMemo(() => investments.filter(inv => inv.isActive), [investments]);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Investissements</h1>
            <p className="text-gray-400 mt-2 max-w-xl">
              Gérez les portefeuilles clients, lancez des sessions de trading et suivez les niveaux actifs.
            </p>
          </div>
          <div className="rounded-3xl bg-slate-950/80 border border-slate-700 p-4 shadow-xl">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Investissements actifs</p>
            <p className="text-3xl font-semibold mt-2 text-white">{activeInvestments.length}</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {clients.map((client) => {
            const clientInvestment = investments.find(inv => inv.clientId === client.id && inv.isActive);
            return (
              <div key={client.id} className="bg-gray-900 border border-slate-700 rounded-3xl p-6 shadow-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-16 w-16 rounded-full bg-slate-800 overflow-hidden">
                    {client.photo ? (
                      <img src={client.photo} alt={client.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-500">USER</div>
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">{client.name}</h2>
                    <p className="text-sm text-slate-400">{client.country}</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-slate-300 mb-4">
                  <p><span className="text-slate-400">ID client:</span> {client.id}</p>
                  <p><span className="text-slate-400">Investi:</span> ${client.investmentAmount}</p>
                  <p><span className="text-slate-400">Profit:</span> ${client.profit}</p>
                  <p><span className="text-slate-400">Niveau:</span> {client.level}</p>
                </div>
                <div className="space-y-3">
                  <button
                    disabled={!!clientInvestment}
                    onClick={() => startInvestment(client.id)}
                    className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {clientInvestment ? 'Investissement en cours' : 'Lancer l’investissement'}
                  </button>
                  {clientInvestment && (
                    <div className="rounded-2xl bg-slate-950 p-4 text-sm text-slate-300">
                      <p className="text-slate-400">Progression actuelle</p>
                      <p className="mt-2 text-lg font-semibold">{clientInvestment.progress}%</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}