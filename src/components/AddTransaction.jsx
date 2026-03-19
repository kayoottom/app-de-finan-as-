import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import styles from './AddTransaction.module.css';

const CATEGORIES = {
  income:  ['Trabalho', 'Investimento', 'Presente', 'Outro'],
  expense: ['Moradia', 'Alimentação', 'Transporte', 'Saúde', 'Lazer', 'Educação', 'Outro'],
};

const today = () => new Date().toISOString().split('T')[0];

const AddTransaction = ({ onClose }) => {
  const { addTransaction } = useFinance();
  const [form, setForm] = useState({
    type: 'expense',
    description: '',
    amount: '',
    category: 'Alimentação',
    date: today(),
  });
  const [error, setError] = useState('');

  const set = (field, value) => {
    setForm(p => {
      const next = { ...p, [field]: value };
      if (field === 'type') next.category = CATEGORIES[value][0];
      return next;
    });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description.trim()) return setError('Informe uma descrição.');
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) return setError('Valor inválido.');
    addTransaction({ ...form, amount });
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Nova transação</h2>
          <button className={styles.close} onClick={onClose}>✕</button>
        </div>

        <div className={styles.typeToggle}>
          {['expense','income'].map(t => (
            <button
              key={t}
              className={`${styles.typeBtn} ${form.type === t ? styles.typeActive : ''} ${styles[t]}`}
              onClick={() => set('type', t)}
              type="button"
            >
              {t === 'income' ? '↑ Receita' : '↓ Despesa'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Descrição</label>
            <input
              type="text"
              placeholder="Ex: Aluguel, Salário..."
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label>Valor (R$)</label>
              <input
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0,00"
                value={form.amount}
                onChange={e => set('amount', e.target.value)}
              />
            </div>
            <div className={styles.field}>
              <label>Data</label>
              <input
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label>Categoria</label>
            <select
              value={form.category}
              onChange={e => set('category', e.target.value)}
            >
              {CATEGORIES[form.type].map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit" className={styles.submit}>
            Adicionar
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTransaction;
