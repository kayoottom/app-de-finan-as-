import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import AddTransaction from '../components/AddTransaction';
import styles from './Transactions.module.css';

const fmt = (v) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const fmtDate = (d) =>
  new Date(d + 'T00:00:00').toLocaleDateString('pt-BR');

const MONTHS = [
  'Janeiro','Fevereiro','Março','Abril','Maio','Junho',
  'Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'
];

export default function Transactions() {
  const { transactions, deleteTransaction } = useFinance();
  const [showModal, setShowModal] = useState(false);
  const [filterType, setFilterType] = useState('all');
  const [filterMonth, setFilterMonth] = useState('all');

  const months = [...new Set(transactions.map(t => t.date.slice(0, 7)))].sort().reverse();

  const filtered = transactions.filter(t => {
    if (filterType !== 'all' && t.type !== filterType) return false;
    if (filterMonth !== 'all' && !t.date.startsWith(filterMonth)) return false;
    return true;
  });

  // group by month
  const grouped = filtered.reduce((acc, t) => {
    const month = t.date.slice(0, 7);
    if (!acc[month]) acc[month] = [];
    acc[month].push(t);
    return acc;
  }, {});

  const monthLabel = (key) => {
    const [year, m] = key.split('-');
    return `${MONTHS[parseInt(m) - 1]} ${year}`;
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Transações</h1>
          <p className={styles.sub}>{filtered.length} registros encontrados</p>
        </div>
        <button className={styles.addBtn} onClick={() => setShowModal(true)}>
          + Nova transação
        </button>
      </header>

      {/* Filters */}
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          {['all','income','expense'].map(t => (
            <button
              key={t}
              className={`${styles.filterBtn} ${filterType === t ? styles.filterActive : ''}`}
              onClick={() => setFilterType(t)}
            >
              {t === 'all' ? 'Todos' : t === 'income' ? 'Receitas' : 'Despesas'}
            </button>
          ))}
        </div>

        <select
          className={styles.monthSelect}
          value={filterMonth}
          onChange={e => setFilterMonth(e.target.value)}
        >
          <option value="all">Todos os meses</option>
          {months.map(m => (
            <option key={m} value={m}>{monthLabel(m)}</option>
          ))}
        </select>
      </div>

      {/* Grouped list */}
      {Object.keys(grouped).sort().reverse().map(month => (
        <div key={month} className={styles.group}>
          <h3 className={styles.groupTitle}>{monthLabel(month)}</h3>
          <div className={styles.txTable}>
            {grouped[month].map(t => (
              <div key={t.id} className={styles.txRow}>
                <div className={`${styles.badge} ${styles[t.type]}`}>
                  {t.type === 'income' ? '↑' : '↓'}
                </div>
                <div className={styles.txInfo}>
                  <span className={styles.txDesc}>{t.description}</span>
                  <span className={styles.txMeta}>{t.category} · {fmtDate(t.date)}</span>
                </div>
                <span className={`${styles.txAmt} ${t.type === 'income' ? styles.pos : styles.neg}`}>
                  {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                </span>
                <button
                  className={styles.deleteBtn}
                  onClick={() => deleteTransaction(t.id)}
                  title="Remover"
                >✕</button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className={styles.empty}>Nenhuma transação encontrada.</div>
      )}

      {showModal && <AddTransaction onClose={() => setShowModal(false)} />}
    </div>
  );
}
