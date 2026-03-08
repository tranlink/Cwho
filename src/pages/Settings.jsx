import { useState } from 'react';
import { getStore, setStore } from '../hooks/useStorage';

const inputStyle = {
  background: 'var(--bg-tertiary)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  color: 'var(--text-primary)',
  padding: '0.5rem 0.75rem',
  fontSize: '0.875rem',
  outline: 'none',
  width: '100%',
};

export default function Settings() {
  const student = getStore('student') || {};
  const [name, setName] = useState(student.name || '');
  const [examDate, setExamDate] = useState(student.examDate || '');
  const [saved, setSaved] = useState(false);

  const save = () => {
    const s = getStore('student') || {};
    s.name = name;
    s.examDate = examDate;
    setStore('student', s);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const resetProgress = () => {
    if (!confirm('Reset ALL progress? This cannot be undone.')) return;
    ['progress', 'flashcards', 'dailyLog', 'quizHistory', 'sessions', 'lastSession'].forEach(k => localStorage.removeItem(k));
    window.location.reload();
  };

  const exportData = () => {
    const data = {};
    ['student', 'progress', 'flashcards', 'dailyLog', 'quizHistory', 'sessions'].forEach(k => { data[k] = getStore(k); });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `cwho-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };

  const importData = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        Object.entries(data).forEach(([k, v]) => setStore(k, v));
        alert('Imported! Refreshing…');
        window.location.reload();
      } catch { alert('Invalid backup file.'); }
    };
    reader.readAsText(file);
  };

  const hours = Math.round((student.totalStudyMinutes || 0) / 60 * 10) / 10;

  return (
    <div className="fade-in" style={{ maxWidth: 560, margin: '0 auto', padding: '1.5rem 1rem' }}>
      <h1 className="page-title">⚙️ Settings</h1>

      {/* Your Info */}
      <div className="card mb-3">
        <div className="card-header">
          <h2 className="card-title">Your Info</h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
          <label className="text-sm" style={{ color: 'var(--text-secondary)', flexShrink: 0, marginRight: '1rem' }}>Your name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" style={{ ...inputStyle, maxWidth: 220 }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
          <label className="text-sm" style={{ color: 'var(--text-secondary)', flexShrink: 0, marginRight: '1rem' }}>Exam date</label>
          <input type="date" value={examDate} onChange={e => setExamDate(e.target.value)} style={{ ...inputStyle, maxWidth: 220 }} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 0' }}>
          <label className="text-sm" style={{ color: 'var(--text-secondary)' }}>Total study time</label>
          <span className="text-sm text-muted">{student.totalStudyMinutes || 0} min ({hours} hrs)</span>
        </div>

        <div className="btn-row mt-2">
          <button onClick={save} className="btn btn-primary">
            {saved ? '✓ Saved!' : 'Save'}
          </button>
          <button onClick={resetProgress} className="btn btn-danger">
            Reset All Progress
          </button>
        </div>
      </div>

      {/* Data Backup */}
      <div className="card mb-3">
        <div className="card-header">
          <h2 className="card-title">Data Backup</h2>
        </div>
        <p className="text-sm text-muted mb-2">Export your progress or import from a backup.</p>
        <div className="btn-row">
          <button onClick={exportData} className="btn btn-primary">Export</button>
          <label className="btn btn-secondary" style={{ cursor: 'pointer' }}>
            Import
            <input type="file" accept=".json" onChange={importData} style={{ display: 'none' }} />
          </label>
        </div>
      </div>

      {/* About */}
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">About</h2>
        </div>
        <p className="text-sm" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>C-Who Study Tool</p>
        <p className="text-sm text-muted mt-1">Built for DIT633 • Powered by SM-2 spaced repetition</p>
      </div>
    </div>
  );
}
