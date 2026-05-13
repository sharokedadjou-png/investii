'use client';

import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';

export default function NotificationsPage() {
  const { notifications } = useApp();

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-gray-400 mt-2 max-w-2xl">
            Alertes système et informations importantes pour votre plateforme de trading.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {notifications.map((notif) => (
            <div key={notif.id} className="rounded-3xl border border-slate-700 bg-gray-900 p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className={`rounded-full px-3 py-1 text-xs ${notif.type === 'success' ? 'bg-emerald-500/15 text-emerald-300' : notif.type === 'warning' ? 'bg-amber-500/15 text-amber-300' : 'bg-sky-500/15 text-sky-300'}`}>
                  {notif.type}
                </span>
                <span className="text-xs text-slate-500">{new Date(notif.timestamp).toLocaleTimeString()}</span>
              </div>
              <p className="text-lg font-semibold text-white">{notif.message}</p>
            </div>
          ))}
          {notifications.length === 0 && (
            <div className="rounded-3xl border border-slate-700 bg-gray-900 p-12 text-center text-slate-500">
              Aucune notification pour le moment.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}