import { NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <strong>Gestão de Atividades</strong>
        <nav className={styles.nav}>
          <NavLink to="/tasks">Tarefas</NavLink>
          <NavLink to="/tasks/new">Nova tarefa</NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}