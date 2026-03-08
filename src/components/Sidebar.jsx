import { useLocation, useNavigate, NavLink } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';

const navItems = [
  { to: '/',           icon: '📊', label: 'Dashboard',  key: '1' },
  { to: '/flashcards', icon: '🃏', label: 'Flashcards', key: '2' },
  { to: '/quiz',       icon: '📝', label: 'Quiz',       key: '3' },
  { to: '/daily',      icon: '⏱',  label: 'Daily',      key: '4' },
  { to: '/progress',   icon: '📈', label: 'Progress',   key: '5' },
  { to: '/resources',  icon: '📚', label: 'Resources',  key: '6' },
  { to: '/exercises',  icon: '🔬', label: 'Exercises',  key: '7' },
  { to: '/settings',   icon: '⚙️', label: 'Settings',   key: '8' },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close sidebar on route change (mobile)
  useEffect(() => { setOpen(false); }, [location.pathname]);

  // Keyboard shortcuts 1-6
  const handleKey = useCallback((e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
    const item = navItems.find(n => n.key === e.key);
    if (item) navigate(item.to);
  }, [navigate]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  return (
    <>
      <button className="hamburger" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
        {open ? '✕' : '☰'}
      </button>

      <div
        className={`sidebar-overlay${open ? ' visible' : ''}`}
        onClick={() => setOpen(false)}
      />

      <aside className={`sidebar${open ? ' open' : ''}`}>
        <div className="sidebar-brand">
          <h1>📚 C-Who</h1>
          <div className="subtitle">DIT633 Study Tool</div>
        </div>

        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => isActive ? 'active' : ''}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.label}
                <span className="nav-shortcut">{item.key}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="sidebar-footer">v2.0 — GitHub Dark</div>
      </aside>
    </>
  );
}
