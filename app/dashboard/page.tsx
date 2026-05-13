'use client';

import dynamic from 'next/dynamic';
import type { ApexOptions } from 'apexcharts';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';

const Chart = dynamic(() => import('react-apexcharts'), { ssr: false });

export default function Dashboard() {
  const { clients, totalInvested, activeInvestments, notifications } = useApp();

  const chartOptions: ApexOptions = {
    chart: {
      type: 'line',
      background: 'transparent',
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    },
    yaxis: {
      labels: {
        style: {
          colors: '#ffffff',
        },
      },
    },
    colors: ['#00ff00'],
    theme: {
      mode: 'dark',
    },
  };

  const chartSeries = [{
    name: 'Performance',
    data: [30, 40, 35, 50, 49, 60],
  }];

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Tableau de Bord</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-400">Clients Inscrits</h3>
            <p className="text-3xl font-bold">{clients.length}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-400">Investissements Actifs</h3>
            <p className="text-3xl font-bold">{activeInvestments}</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-400">Montant Investi</h3>
            <p className="text-3xl font-bold">${totalInvested}</p>
          </div>
        </div>

        <div className="bg-gray-800 p-6 rounded-lg mb-8">
          <h3 className="text-xl font-semibold mb-4">Graphique de Performance</h3>
          <Chart options={chartOptions} series={chartSeries} type="line" height={300} />
        </div>

        <div className="bg-gray-800 p-6 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Activité Récente</h3>
          <ul>
            {notifications.slice(0, 5).map((notif) => (
              <li key={notif.id} className="mb-2 p-2 bg-gray-700 rounded">
                <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                  notif.type === 'success' ? 'bg-green-400' :
                  notif.type === 'warning' ? 'bg-yellow-400' : 'bg-blue-400'
                }`}></span>
                {notif.message}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}