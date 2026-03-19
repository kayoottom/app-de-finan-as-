import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import AddTransaction from '../components/AddTransaction';
import styles from './Dashboard.module.css';

const fmt = (v) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const CATEGORY_COLORS = {
  Moradia: '#60a5fa', Alimentação: '#f97316', Transporte: '#a78bfa',
  Saúde: '#34d399', Lazer: '#f472b6', Educação: '#fbbf24',
  Trabalho: '#a3e635', Investimento: '#2dd4bf', Presente: '#e879f9', Outro: '#94a3b8',
};

export default function Dashboard() {
  const { balance, totalIncome, totalExpense, transactions, goalProgress, goal } = useFinance();
  const [showModal, setShowModal] = useState(false);

  // expenses by category
  const byCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const recent = transactions.slice(0, 5);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Visão Geral</h1>
          <p className={styles.sub}>Acompanhe seu fluxo financeiro</p>
        </div>
        <button className={styles.addBtn} onClick={() => setShowModal(true)}>
          + Nova transação
        </button>
      </header>

      {/* Cards */}
      <div className={styles.cards}>
        <div className={`${styles.card} ${styles.cardBalance}`}>
          <span className={styles.cardLabel}>Saldo atual</span>
          <span className={`${styles.cardValue} ${balance >= 0 ? styles.pos : styles.neg}`}>
            {fmt(balance)}
          </span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Total de receitas</span>
          <span className={`${styles.cardValue} ${styles.pos}`}>{fmt(totalIncome)}</span>
        </div>
        <div className={styles.card}>
          <span className={styles.cardLabel}>Total de despesas</span>
          <span className={`${styles.cardValue} ${styles.neg}`}>{fmt(totalExpense)}</span>
        </div>
      </div>

      <div className={styles.bottom}>
        {/* Recent */}
        <div className={styles.panel}>
          <h2 className={styles.panelTitle}>Transações recentes</h2>
          <ul className={styles.txList}>
            {recent.map(t => (
              <li key={t.id} className={styles.txItem}>
                <div
                  className={styles.txDot}
                  style={{ background: CATEGORY_COLORS[t.category] || '#94a3b8' }}
                />
                <div className={styles.txInfo}>
                  <span className={styles.txDesc}>{t.description}</span>
                  <span className={styles.txCat}>{t.category}</span>
                </div>
                <span className={`${styles.txAmount} ${t.type === 'income' ? styles.pos : styles.neg}`}>
                  {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right col */}
        <div className={styles.rightCol}>
          {/* Goal mini */}
          <div className={styles.panel}>
            <h2 className={styles.panelTitle}>Meta · {goal.label}</h2>
            <p className={styles.goalTarget}>{fmt(goal.amount)}</p>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${goalProgress}%` }}
              />
            </div>
            <p className={styles.goalPct}>{goalProgress.toFixed(1)}% atingido</p>
          </div>

          {/* Categories */}
          <div className={styles.panel}>
            <h2 className={styles.panelTitle}>Despesas por categoria</h2>
            <ul className={styles.catList}>
              {Object.entries(byCategory)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, val]) => (
                  <li key={cat} className={styles.catItem}>
                    <span
                      className={styles.catDot}
                      style={{ background: CATEGORY_COLORS[cat] || '#94a3b8' }}
                    />
                    <span className={styles.catName}>{cat}</span>
                    <span className={styles.catVal}>{fmt(val)}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>

      {showModal && <AddTransaction onClose={() => setShowModal(false)} />}
    </div>
  );
}
