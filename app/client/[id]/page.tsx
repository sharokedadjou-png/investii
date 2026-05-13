'use client';

import { useParams, useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Phone, MapPin, Mail } from 'lucide-react';

export default function ClientProfile() {
  const params = useParams();
  const router = useRouter();
  const { clients } = useApp();
  const clientId = params.id as string;
  const client = clients.find((c) => c.id === clientId);
  const [isValidating, setIsValidating] = useState(false);
  const [isValidated, setIsValidated] = useState(false);

  if (!client) {
    return (
      <div className="flex min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-400 text-lg">Client non trouvé</p>
          </div>
        </div>
      </div>
    );
  }

  const handleValidation = async () => {
    setIsValidating(true);
    
    // Simulate validation animation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsValidated(true);
    setIsValidating(false);

    // Redirect to investment page after animation
    setTimeout(() => {
      router.push(`/investment/${clientId}`);
    }, 1500);
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950">
      <Sidebar />
      
      <div className="flex-1 p-6 md:p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Profil du Client
          </h1>
          <p className="text-gray-400 mt-2">Validation et démarrage de l'investissement</p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Client Info */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 sticky top-8">
              {/* Client Photo */}
              <div className="mb-6">
                {client.photo ? (
                  <img
                    src={client.photo}
                    alt={client.name}
                    className="w-full h-64 rounded-2xl object-cover border-4 border-blue-400/50"
                  />
                ) : (
                  <div className="w-full h-64 rounded-2xl bg-gradient-to-br from-blue-400 to-cyan-300 flex items-center justify-center text-white text-6xl font-bold">
                    {client.name[0]}
                  </div>
                )}
              </div>

              {/* Client Details */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">{client.name}</h2>
                  <div className="flex items-center gap-2 text-blue-400">
                    <CheckCircle size={16} />
                    <span className="text-sm font-semibold">Prêt à investir</span>
                  </div>
                </div>

                <div className="space-y-3 bg-gray-800/50 rounded-xl p-4 border border-slate-700/30">
                  <div className="flex items-center gap-3">
                    <MapPin size={18} className="text-blue-400" />
                    <div>
                      <p className="text-xs text-gray-500">Pays</p>
                      <p className="font-semibold text-white">{client.country}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone size={18} className="text-blue-400" />
                    <div>
                      <p className="text-xs text-gray-500">Téléphone</p>
                      <p className="font-semibold text-white">{client.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail size={18} className="text-blue-400" />
                    <div>
                      <p className="text-xs text-gray-500">Email</p>
                      <p className="font-semibold text-white truncate">{client.email}</p>
                    </div>
                  </div>
                </div>

                {/* ID Badge */}
                <div className="bg-blue-500/20 border border-blue-500/50 rounded-xl p-3 text-center">
                  <p className="text-xs text-gray-400 mb-1">ID Client</p>
                  <p className="text-sm font-mono font-semibold text-blue-300">{client.id}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validation Section */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8">
              <h3 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                <div className="w-1 h-8 bg-gradient-to-b from-blue-400 to-cyan-300 rounded-full"></div>
                Validation du Numéro de Téléphone
              </h3>

              {/* Validation Status */}
              <div className="space-y-6">
                {!isValidating && !isValidated && (
                  <>
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6">
                      <p className="text-gray-300 mb-4">
                        Avant de démarrer l'investissement, nous devons valider votre numéro de téléphone.
                      </p>
                      <p className="text-blue-300 font-medium mb-4">
                        📱 Numéro enregistré: <span className="text-white">{client.phone}</span>
                      </p>
                      <p className="text-gray-400 text-sm">
                        Un code de validation sera envoyé par SMS. Cliquez sur le bouton ci-dessous pour continuer.
                      </p>
                    </div>

                    <button
                      onClick={handleValidation}
                      className="w-full px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl shadow-lg shadow-green-500/50 transition-all font-semibold text-lg hover:scale-105"
                    >
                      ✓ Valider le Numéro
                    </button>
                  </>
                )}

                {isValidating && (
                  <div className="flex flex-col items-center gap-6 py-12">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 border-4 border-gray-600 border-t-blue-400 rounded-full"
                    />
                    
                    <div className="text-center">
                      <p className="text-white font-semibold mb-2">Validation en cours...</p>
                      <p className="text-gray-400 text-sm">Envoi du code de vérification</p>
                    </div>

                    {/* Validation Steps */}
                    <div className="w-full space-y-3 mt-6">
                      <div className="flex items-center gap-3 p-3 bg-blue-500/20 rounded-lg border border-blue-500/30">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                          className="w-2 h-2 bg-blue-400 rounded-full"
                        />
                        <span className="text-sm text-gray-300">Vérification du numéro</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-500/20 rounded-lg border border-blue-500/30">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
                          className="w-2 h-2 bg-blue-400 rounded-full"
                        />
                        <span className="text-sm text-gray-300">Envoi du code SMS</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-500/20 rounded-lg border border-blue-500/30">
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 0.5, repeat: Infinity, delay: 0.4 }}
                          className="w-2 h-2 bg-blue-400 rounded-full"
                        />
                        <span className="text-sm text-gray-300">Initialisation de l'investissement</span>
                      </div>
                    </div>
                  </div>
                )}

                {isValidated && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center gap-6 py-12"
                  >
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 0.5 }}
                      className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border-2 border-green-400"
                    >
                      <CheckCircle size={40} className="text-green-400" />
                    </motion.div>

                    <div className="text-center">
                      <p className="text-white font-bold text-xl mb-2">Numéro Validé!</p>
                      <p className="text-gray-400">Redirection vers votre page d'investissement...</p>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Info Box */}
              <div className="mt-8 bg-gray-800/50 rounded-xl p-4 border border-slate-700/30">
                <p className="text-xs text-gray-500 mb-2">🔒 SÉCURITÉ</p>
                <p className="text-sm text-gray-400">
                  Vos données personnelles sont chiffrées et sécurisées selon les normes internationales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}