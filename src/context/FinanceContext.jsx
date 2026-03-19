import { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext(null);

const STORAGE_KEY = 'finance_data';

const defaultData = {
  transactions: [
    { id: '1', type: 'income',  description: 'Salário',         amount: 5000, category: 'Trabalho',    date: '2025-03-01' },
    { id: '2', type: 'expense', description: 'Aluguel',         amount: 1500, category: 'Moradia',     date: '2025-03-05' },
    { id: '3', type: 'expense', description: 'Supermercado',    amount: 420,  category: 'Alimentação', date: '2025-03-08' },
    { id: '4', type: 'income',  description: 'Freelance',       amount: 800,  category: 'Trabalho',    date: '2025-03-10' },
    { id: '5', type: 'expense', description: 'Streaming',       amount: 55,   category: 'Lazer',       date: '2025-03-12' },
    { id: '6', type: 'expense', description: 'Academia',        amount: 120,  category: 'Saúde',       date: '2025-03-15' },
    { id: '7', type: 'expense', description: 'Restaurante',     amount: 180,  category: 'Alimentação', date: '2025-03-18' },
    { id: '8', type: 'income',  description: 'Dividendos',      amount: 200,  category: 'Investimento',date: '2025-03-20' },
  ],
  goal: { amount: 1500, label: 'Reserva de emergência' },
};

export const FinanceProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : defaultData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const addTransaction = (tx) => {
    setData(prev => ({
      ...prev,
      transactions: [
        { ...tx, id: crypto.randomUUID() },
        ...prev.transactions,
      ],
    }));
  };

  const deleteTransaction = (id) => {
    setData(prev => ({
      ...prev,
      transactions: prev.transactions.filter(t => t.id !== id),
    }));
  };

  const updateGoal = (goal) => {
    setData(prev => ({ ...prev, goal }));
  };

  const totalIncome = data.transactions
    .filter(t => t.type === 'income')
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = data.transactions
    .filter(t => t.type === 'expense')
    .reduce((s, t) => s + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const saved = Math.max(0, balance);
  const goalProgress = Math.min(100, (saved / (data.goal.amount || 1)) * 100);

  return (
    <FinanceContext.Provider value={{
      transactions: data.transactions,
      goal: data.goal,
      totalIncome,
      totalExpense,
      balance,
      saved,
      goalProgress,
      addTransaction,
      deleteTransaction,
      updateGoal,
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider');
  return ctx;
};
