'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Sidebar from '../components/Sidebar';

export default function SettingsPage() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const router = useRouter();

  const handleClear = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('investment-demo-data');
      router.refresh();
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Paramètres</h1>
          <p className="text-gray-400 mt-2 max-w-2xl">
            Contrôlez les préférences de l’interface, les notifications et la gestion des données locales.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-700 bg-gray-900 p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Préférences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <div>
                  <p className="font-semibold">Mode sombre</p>
                  <p className="text-sm text-slate-400">Activer le thème nuit.</p>
                </div>
                <button onClick={() => setDarkMode(!darkMode)} className="btn-primary px-4 py-2">
                  {darkMode ? 'Activé' : 'Désactivé'}
                </button>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950 p-4">
                <div>
                  <p className="font-semibold">Notifications</p>
                  <p className="text-sm text-slate-400">Recevoir les alertes en temps réel.</p>
                </div>
                <button onClick={() => setNotificationsEnabled(!notificationsEnabled)} className="btn-primary px-4 py-2">
                  {notificationsEnabled ? 'Activées' : 'Désactivées'}
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-700 bg-gray-900 p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4">Sécurité & données</h2>
            <div className="space-y-4">
              <button onClick={handleClear} className="btn-danger w-full">
                Effacer les données locales
              </button>
              <div className="rounded-2xl bg-slate-950 p-4 text-slate-300">
                <p className="font-semibold">Informations du compte</p>
                <p className="text-sm text-slate-500 mt-2">admin@demo.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}