'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';
import { Plus, CheckCircle } from 'lucide-react';

const countries = [
  { name: 'Cameroun', code: '+237', flag: '🇨🇲', defaultAmount: 250 },
  { name: 'France', code: '+33', flag: '🇫🇷', defaultAmount: 500 },
  { name: 'États-Unis', code: '+1', flag: '🇺🇸', defaultAmount: 1000 },
  { name: 'Royaume-Uni', code: '+44', flag: '🇬🇧', defaultAmount: 800 },
  { name: 'Canada', code: '+1', flag: '🇨🇦', defaultAmount: 750 },
  { name: 'Belgique', code: '+32', flag: '🇧🇪', defaultAmount: 600 },
  { name: 'Suisse', code: '+41', flag: '🇨🇭', defaultAmount: 900 },
  { name: 'Allemagne', code: '+49', flag: '🇩🇪', defaultAmount: 850 },
];

export default function Clients() {
  const { clients, addClient } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    photo: '',
  });
  const [validationError, setValidationError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleCountryChange = (country: (typeof countries)[0]) => {
    setSelectedCountry(country);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData({ ...formData, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    setSuccessMessage('');

    if (!formData.name || !formData.phone || !formData.email || !formData.photo) {
      setValidationError('Tous les champs sont requis');
      return;
    }

    if (formData.phone.length < 8) {
      setValidationError('Numéro de téléphone invalide');
      return;
    }

    const newClient = {
      name: formData.name,
      country: selectedCountry.name,
      phone: `${selectedCountry.code} ${formData.phone}`,
      email: formData.email,
      photo: formData.photo,
    };

    addClient(newClient);
    setSuccessMessage(`✨ ${formData.name} a été inscrit avec succès!`);
    
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', photo: '' });
      setShowForm(false);
      setSuccessMessage('');
    }, 2000);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950">
      <Sidebar />
      <div className="flex-1 p-6 md:p-8 overflow-auto">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Gestion des Clients
            </h1>
            <p className="text-gray-400 mt-2">Inscrivez vos clients et suivez leurs investissements en temps réel</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-2xl shadow-lg shadow-blue-500/50 transition-all font-semibold hover:scale-105"
          >
            <Plus size={20} />
            {showForm ? 'Annuler' : 'Ajouter Client'}
          </button>
        </div>

        {/* Form Section */}
        {showForm && (
          <div className="bg-gray-900/80 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-6 md:p-8 mb-8 shadow-2xl shadow-blue-500/20">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-cyan-300 rounded-full"></div>
              Inscription Nouvelle Client
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {validationError && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-xl text-sm">
                  ❌ {validationError}
                </div>
              )}

              {successMessage && (
                <div className="bg-green-500/20 border border-green-500/50 text-green-300 px-4 py-3 rounded-xl text-sm flex items-center gap-2">
                  <CheckCircle size={18} />
                  {successMessage}
                </div>
              )}

              {/* Nom et Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Nom complet</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Ex: Jean Dupont"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="email@exemple.com"
                    required
                  />
                </div>
              </div>

              {/* Country Selection */}
              <div>
                <label className="block text-sm font-semibold mb-3 text-gray-300">Sélectionner le pays & indicatif</label>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 md:gap-3">
                  {countries.map((country) => (
                    <button
                      key={country.code + country.name}
                      type="button"
                      onClick={() => handleCountryChange(country)}
                      className={`p-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                        selectedCountry.code === country.code && selectedCountry.name === country.name
                          ? 'bg-blue-600/40 border-blue-400 shadow-lg shadow-blue-500/50 ring-2 ring-blue-500/50'
                          : 'bg-gray-800/50 border-slate-600 hover:border-slate-500'
                      }`}
                    >
                      <div className="text-2xl mb-1 h-8 flex items-center justify-center">{country.flag}</div>
                      <div className="text-xs font-bold text-center leading-tight">{country.code}</div>
                      <div className="text-xs text-gray-400 text-center leading-tight line-clamp-1">{country.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Phone and Photo */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Numéro de téléphone</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      disabled
                      value={selectedCountry.code}
                      className="w-20 px-3 py-3 bg-gray-700/70 border border-slate-600 rounded-xl text-white font-semibold text-center"
                    />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="flex-1 px-4 py-3 bg-gray-800/50 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      placeholder="678901234"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2 text-gray-300">Photo du client</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-slate-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </div>

              {/* Photo Preview */}
              {formData.photo && (
                <div className="flex gap-3">
                  <img src={formData.photo} alt="Preview" className="w-20 h-20 rounded-xl object-cover border-2 border-blue-400" />
                  <div className="text-sm text-gray-400">Photo confirmée</div>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl shadow-lg shadow-green-500/50 transition-all font-semibold hover:scale-105"
                >
                  ✓ Inscrire le client
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Clients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client) => (
            <div
              key={client.id}
              className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 shadow-xl hover:shadow-2xl hover:border-blue-500/50 transition-all duration-300 hover:scale-105 group"
            >
              {/* Client Image */}
              <div className="mb-4 relative">
                {client.photo ? (
                  <img
                    src={client.photo}
                    alt={client.name}
                    className="w-full h-40 rounded-2xl object-cover border-2 border-blue-400/50 group-hover:border-blue-400"
                  />
                ) : (
                  <div className="w-full h-40 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center text-white text-3xl font-bold">
                    {client.name[0]}
                  </div>
                )}
              </div>

              {/* Client Info */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white line-clamp-1">{client.name}</h3>
                <p className="text-sm text-blue-400 font-medium">{client.country}</p>
                <p className="text-xs text-gray-500 mt-1 line-clamp-1">{client.email}</p>
              </div>

              {/* Stats */}
              <div className="space-y-2 text-sm bg-gray-800/50 rounded-xl p-3 mb-4 border border-slate-700/30">
                <div className="flex justify-between">
                  <span className="text-gray-500">Téléphone:</span>
                  <span className="text-gray-300 font-medium">{client.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Investi:</span>
                  <span className="text-green-400 font-semibold">${client.investmentAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Profit:</span>
                  <span className="text-blue-400 font-semibold">${client.profit}</span>
                </div>
              </div>

              {/* Action Button */}
              <Link href={`/client/${client.id}`} legacyBehavior>
                <a className="block w-full px-4 py-3 text-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 rounded-xl shadow-lg shadow-blue-500/30 transition-all font-semibold hover:shadow-blue-500/50">
                  → Voir Profil
                </a>
              </Link>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {clients.length === 0 && !showForm && (
          <div className="text-center py-16 col-span-full">
            <div className="text-6xl mb-4">📭</div>
            <p className="text-gray-400 text-lg mb-4">Aucun client enregistré</p>
            <p className="text-gray-500">Commencez par ajouter un nouveau client en cliquant sur le bouton "Ajouter Client"</p>
          </div>
        )}
      </div>
    </div>
  );
}
