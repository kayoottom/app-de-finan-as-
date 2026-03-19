import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const nav = [
  { to: '/',             label: 'Visão Geral',  icon: '◈' },
  { to: '/transactions', label: 'Transações',   icon: '↕' },
  { to: '/goal',         label: 'Meta',         icon: '◎' },
];

const Sidebar = () => (
  <aside className={styles.sidebar}>
    <div className={styles.brand}>
      <span className={styles.brandIcon}>◈</span>
      <span>Fluxo</span>
    </div>

    <nav className={styles.nav}>
      {nav.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `${styles.navItem} ${isActive ? styles.active : ''}`
          }
        >
          <span className={styles.icon}>{icon}</span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>

    <div className={styles.footer}>
      <span className={styles.version}>v1.0.0</span>
    </div>
  </aside>
);

export default Sidebar;
