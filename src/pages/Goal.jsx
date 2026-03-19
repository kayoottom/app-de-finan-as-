import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import styles from './Goal.module.css';

const fmt = (v) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function Goal() {
  const { goal, goalProgress, saved, balance, updateGoal } = useFinance();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ amount: goal.amount, label: goal.label });

  const handleSave = (e) => {
    e.preventDefault();
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) return;
    updateGoal({ amount, label: form.label || 'Meta' });
    setEditing(false);
  };

  const remaining = Math.max(0, goal.amount - saved);
  const status = goalProgress >= 100
    ? { label: '🎉 Meta atingida!', color: '#a3e635' }
    : goalProgress >= 75
    ? { label: 'Quase lá! Continue assim.', color: '#fbbf24' }
    : goalProgress >= 40
    ? { label: 'Bom progresso!', color: '#60a5fa' }
    : { label: 'Continue guardando.', color: '#888' };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Meta de economia</h1>
          <p className={styles.sub}>Acompanhe seu objetivo financeiro</p>
        </div>
        {!editing && (
          <button className={styles.editBtn} onClick={() => setEditing(true)}>
            Editar meta
          </button>
        )}
      </header>

      {/* Edit form */}
      {editing && (
        <div className={styles.editCard}>
          <h2 className={styles.editTitle}>Definir meta</h2>
          <form onSubmit={handleSave} className={styles.editForm}>
            <div className={styles.field}>
              <label>Nome da meta</label>
              <input
                type="text"
                value={form.label}
                placeholder="Ex: Reserva de emergência"
                onChange={e => setForm(p => ({ ...p, label: e.target.value }))}
              />
            </div>
            <div className={styles.field}>
              <label>Valor alvo (R$)</label>
              <input
                type="number"
                min="1"
                step="0.01"
                value={form.amount}
                onChange={e => setForm(p => ({ ...p, amount: e.target.value }))}
              />
            </div>
            <div className={styles.editActions}>
              <button type="button" className={styles.cancelBtn} onClick={() => setEditing(false)}>
                Cancelar
              </button>
              <button type="submit" className={styles.saveBtn}>Salvar</button>
            </div>
          </form>
        </div>
      )}

      {/* Progress card */}
      <div className={styles.progressCard}>
        <div className={styles.progressHeader}>
          <span className={styles.goalName}>{goal.label}</span>
          <span className={styles.goalPct} style={{ color: status.color }}>
            {goalProgress.toFixed(1)}%
          </span>
        </div>

        <div className={styles.barTrack}>
          <div
            className={styles.barFill}
            style={{ width: `${goalProgress}%`, background: status.color }}
          />
        </div>

        <p className={styles.statusMsg} style={{ color: status.color }}>
          {status.label}
        </p>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Meta</span>
            <span className={styles.statVal}>{fmt(goal.amount)}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Economizado</span>
            <span className={`${styles.statVal} ${styles.pos}`}>{fmt(saved)}</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statLabel}>Faltam</span>
            <span className={`${styles.statVal} ${remaining > 0 ? styles.neg : styles.pos}`}>
              {fmt(remaining)}
            </span>
          </div>
        </div>
      </div>

      {/* Balance info */}
      <div className={styles.infoCard}>
        <p className={styles.infoText}>
          Seu saldo atual é de{' '}
          <strong style={{ color: balance >= 0 ? '#a3e635' : '#ef4444' }}>
            {fmt(balance)}
          </strong>
          {balance > 0
            ? `, o que representa ${((balance / goal.amount) * 100).toFixed(1)}% da sua meta.`
            : '. Suas despesas superam as receitas no período.'}
        </p>
      </div>
    </div>
  );
}
