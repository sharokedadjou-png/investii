'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Client {
  id: string;
  name: string;
  country: string;
  phone: string;
  email: string;
  photo: string;
  qrCode: string;
  barcode: string;
  level: number;
  investmentAmount: number;
  profit: number;
}

export interface Investment {
  id: string;
  clientId: string;
  progress: number;
  isActive: boolean;
  startTime: number;
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'info' | 'warning';
  timestamp: number;
}

export interface Transaction {
  id: string;
  clientId: string;
  type: 'invest' | 'withdraw' | 'bill';
  amount: number;
  status: 'completed' | 'pending';
  timestamp: number;
}

interface AppContextType {
  clients: Client[];
  investments: Investment[];
  transactions: Transaction[];
  notifications: Notification[];
  totalInvested: number;
  activeInvestments: number;
  isLoggedIn: boolean;
  addClient: (client: Omit<Client, 'id' | 'qrCode' | 'barcode' | 'level' | 'investmentAmount' | 'profit'>) => void;
  startInvestment: (clientId: string) => void;
  updateProgress: (investmentId: string, progress: number) => void;
  addNotification: (message: string, type: Notification['type']) => void;
  withdraw: (clientId: string, amount: number, method: string) => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'timestamp' | 'status'>) => void;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('investment-demo-data');
    if (saved) {
      const data = JSON.parse(saved);
      setClients(data.clients || []);
      setInvestments(data.investments || []);
      setTransactions(data.transactions || []);
      setNotifications(data.notifications || []);
      setIsLoggedIn(data.isLoggedIn || false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('investment-demo-data', JSON.stringify({ clients, investments, transactions, notifications, isLoggedIn }));
  }, [clients, investments, transactions, notifications, isLoggedIn]);

  const totalInvested = clients.reduce((sum, c) => sum + c.investmentAmount, 0);
  const activeInvestments = investments.filter(i => i.isActive).length;

  const addClient = (clientData: Omit<Client, 'id' | 'qrCode' | 'barcode' | 'level' | 'investmentAmount' | 'profit'>) => {
    const id = 'CLI' + Date.now();
    const qrCode = `QR-${id}`;
    const barcode = `BAR-${id}`;
    const newClient: Client = {
      ...clientData,
      id,
      qrCode,
      barcode,
      level: 1,
      investmentAmount: 0,
      profit: 0,
    };
    setClients(prev => [...prev, newClient]);
    addNotification(`Client ${clientData.name} inscrit`, 'success');
  };

  const addTransaction = (transactionData: Omit<Transaction, 'id' | 'timestamp' | 'status'>) => {
    const transaction: Transaction = {
      ...transactionData,
      id: 'TX' + Date.now(),
      timestamp: Date.now(),
      status: 'completed',
    };
    setTransactions(prev => [transaction, ...prev]);
  };

  const startInvestment = (clientId: string) => {
    const investmentId = 'INV' + Date.now();
    const newInvestment: Investment = {
      id: investmentId,
      clientId,
      progress: 0,
      isActive: true,
      startTime: Date.now(),
    };
    setInvestments(prev => [...prev, newInvestment]);
    setClients(prev => prev.map(c => c.id === clientId ? { ...c, investmentAmount: c.investmentAmount + 250 } : c));
    addTransaction({ clientId, type: 'invest', amount: 250 });
    addNotification('Investissement lancé', 'info');
  };

  const updateProgress = (investmentId: string, progress: number) => {
    setInvestments(prev => prev.map(inv => inv.id === investmentId ? { ...inv, progress } : inv));
    if (progress >= 100) {
      setInvestments(prev => prev.map(inv => inv.id === investmentId ? { ...inv, isActive: false } : inv));
      addNotification('Investissement terminé', 'success');
    }
  };

  const addNotification = (message: string, type: Notification['type']) => {
    const notification: Notification = {
      id: 'NOT' + Date.now(),
      message,
      type,
      timestamp: Date.now(),
    };
    setNotifications(prev => [notification, ...prev]);
  };

  const withdraw = (clientId: string, amount: number, method: string) => {
    setClients(prev => prev.map(c => c.id === clientId ? { ...c, profit: Math.max(0, c.profit - amount) } : c));
    addNotification(`Retrait de ${amount}$ via ${method}`, 'info');
    addTransaction({ clientId, type: 'withdraw', amount });
  };

  const addBillTransaction = (clientId: string, amount: number) => {
    addTransaction({ clientId, type: 'bill', amount });
    addNotification(`Validation de ${amount}$ effectuée`, 'success');
  };

  const login = (email: string, password: string) => {
    if (email === 'admin@demo.com' && password === 'admin123') {
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  return (
    <AppContext.Provider value={{
      clients,
      investments,
      transactions,
      notifications,
      totalInvested,
      activeInvestments,
      isLoggedIn,
      addClient,
      startInvestment,
      updateProgress,
      addNotification,
      withdraw,
      addTransaction,
      login,
      logout,
    }}>
      {children}
    </AppContext.Provider>
  );
};