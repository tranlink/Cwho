import { useState, useRef } from 'react';
import { EXERCISES_BY_WP, WP_LIST } from '../data/exercises';
import { usePracticalResults } from '../hooks/usePractical';

export default function Exercises() {
  const [activeWP, setActiveWP] = useState('WP1');
  const [expanded, setExpanded] = useState(null);
  const [showImport, setShowImport] = useState(false);
  const [importMsg, setImportMsg] = useState(null);
  const fileRef = useRef(null);
  const { data: practical, importJSON, markExercise } = usePracticalResults();

  const getStatus = (wp, folder) => {
    const match = practical.exercises.find(
      e => e.wp === wp && (e.exercise === folder || e.path === `${wp}/${folder}`)
    );
    if (!match) return null;
    return match.passed === match.total
      ? { label: 'ALL PASS', cls: 'green', passed: match.passed, total: match.total }
      : { label: `${match.passed}/${match.total}`, cls: 'yellow', passed: match.passed, total: match.total };
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const res = importJSON(ev.target.result);
      setImportMsg(res.ok
        ? { type: 'ok', text: `Imported results (${practical.exercises.length} exercises)` }
        : { type: 'err', text: `Import failed: ${res.error}` });
      setTimeout(() => setImportMsg(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const togglePass = (e, ex) => {
    e.stopPropagation();
    const status = getStatus(ex.wp, ex.folder);
    if (status && status.cls === 'green') {
      // already passing → clear it (mark 0/0 removes it effectively)
      markExercise(ex.wp, ex.folder, 0, 0);
    } else {
      // mark as all-pass with 1 test
      markExercise(ex.wp, ex.folder, 1, 1);
    }
  };

  const exercises = EXERCISES_BY_WP[activeWP] || [];

  return (
    <div className="fade-in">
      <h1 className="page-title">🔬 Exercises</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1.2rem' }}>
        All 34 coding exercises from the DIT633 exercises-with-tests repo.
        Click any exercise to see the full instructions.
      </p>

      {/* Import results panel */}
      <div className="card" style={{ marginBottom: '1.2rem', padding: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '.5rem' }}>
          <div>
            <strong style={{ fontSize: '.95rem' }}>📊 Test Results</strong>
            <span style={{ color: 'var(--muted)', fontSize: '.8rem', marginLeft: '.75rem' }}>
              {practical.exercises.length > 0
                ? `${practical.exercises.length} exercises tracked`
                : 'No results imported yet'}
              {practical.timestamp && (
                <> &middot; Last updated {new Date(practical.timestamp).toLocaleDateString()}</>
              )}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '.5rem' }}>
            <label className="btn btn-outline" style={{ cursor: 'pointer', fontSize: '.8rem' }}>
              📁 Import JSON
              <input ref={fileRef} type="file" accept=".json" onChange={handleFile} style={{ display: 'none' }} />
            </label>
            <button className="btn btn-outline" style={{ fontSize: '.8rem' }}
                    onClick={() => setShowImport(v => !v)}>
              {showImport ? '✕ Close' : '📋 Paste JSON'}
            </button>
          </div>
        </div>

        {importMsg && (
          <div style={{
            marginTop: '.75rem', padding: '.5rem .75rem', borderRadius: 6, fontSize: '.82rem',
            background: importMsg.type === 'ok' ? 'rgba(63,185,80,.12)' : 'rgba(248,81,73,.12)',
            color: importMsg.type === 'ok' ? 'var(--accent-green)' : '#f85149'
          }}>
            {importMsg.type === 'ok' ? '✓' : '✕'} {importMsg.text}
          </div>
        )}

        {showImport && (
          <div style={{ marginTop: '.75rem' }}>
            <p style={{ color: 'var(--muted)', fontSize: '.78rem', marginBottom: '.4rem' }}>
              Paste the JSON output from <code>run_all_tests.sh</code>:
            </p>
            <textarea
              rows={6}
              placeholder='{"exercises": [{"wp":"WP1","exercise":"w1_e1","passed":3,"failed":0,"total":3}, ...]}'
              style={{
                width: '100%', background: 'var(--bg-tertiary, #161b22)', border: '1px solid var(--border)',
                borderRadius: 6, color: 'var(--foreground, #c9d1d9)', padding: '.6rem', fontSize: '.8rem',
                fontFamily: 'monospace', resize: 'vertical', outline: 'none'
              }}
              onKeyDown={e => {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                  const res = importJSON(e.target.value);
                  setImportMsg(res.ok
                    ? { type: 'ok', text: 'Results imported successfully!' }
                    : { type: 'err', text: `Import failed: ${res.error}` });
                  if (res.ok) { e.target.value = ''; setShowImport(false); }
                  setTimeout(() => setImportMsg(null), 4000);
                }
              }}
            />
            <p style={{ color: 'var(--muted)', fontSize: '.72rem', marginTop: '.3rem' }}>
              Press <kbd style={{ background: 'var(--bg-tertiary)', padding: '1px 4px', borderRadius: 3, border: '1px solid var(--border)' }}>Ctrl+Enter</kbd> to import
            </p>
          </div>
        )}
      </div>

      {/* WP tabs */}
      <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {WP_LIST.map(wp => {
          const exs = EXERCISES_BY_WP[wp] || [];
          const done = exs.filter(e => {
            const s = getStatus(e.wp, e.folder);
            return s && s.cls === 'green';
          }).length;
          return (
            <button
              key={wp}
              onClick={() => { setActiveWP(wp); setExpanded(null); }}
              className={`btn ${activeWP === wp ? '' : 'btn-outline'}`}
              style={{ position: 'relative' }}
            >
              {wp}
              {done > 0 && (
                <span style={{
                  marginLeft: 6, fontSize: '.7rem', padding: '1px 5px',
                  borderRadius: 8, background: 'var(--accent-green)', color: '#0f1117'
                }}>{done}/{exs.length}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Exercise cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
        {exercises.map(ex => {
          const status = getStatus(ex.wp, ex.folder);
          const isOpen = expanded === ex.id;
          return (
            <div key={ex.id} className="card" style={{ cursor: 'pointer' }}
                 onClick={() => setExpanded(isOpen ? null : ex.id)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem', flexWrap: 'wrap' }}>
                    <strong>{ex.title}</strong>
                    <span className={`badge ${ex.type === 'Arduino' ? 'badge-cyan' : 'badge-blue'}`}
                          style={{ fontSize: '.7rem' }}>
                      {ex.type}
                    </span>
                    {ex.id.includes('bonus') && (
                      <span className="badge badge-orange" style={{ fontSize: '.7rem' }}>Bonus</span>
                    )}
                  </div>
                  <div style={{ fontSize: '.8rem', color: 'var(--muted)', marginTop: 2 }}>
                    {ex.folder} &middot; Create: <code>{ex.fileToCreate}</code>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
                  {status ? (
                    <span className={`badge badge-${status.cls}`} style={{ fontSize: '.75rem' }}>
                      {status.label}
                    </span>
                  ) : (
                    <span style={{ fontSize: '.75rem', color: 'var(--muted)' }}>Not tested</span>
                  )}
                  <button
                    title={status && status.cls === 'green' ? 'Mark incomplete' : 'Mark as done'}
                    onClick={(e) => togglePass(e, ex)}
                    style={{
                      background: status && status.cls === 'green'
                        ? 'var(--accent-green, #3fb950)' : 'var(--bg-tertiary, #161b22)',
                      border: `1px solid ${status && status.cls === 'green' ? 'var(--accent-green)' : 'var(--border)'}`,
                      borderRadius: 6, cursor: 'pointer', padding: '2px 8px',
                      fontSize: '.75rem', color: status && status.cls === 'green' ? '#0f1117' : 'var(--muted)',
                      transition: 'all .15s'
                    }}
                  >
                    {status && status.cls === 'green' ? '✓' : '○'}
                  </button>
                  <span style={{ fontSize: '.8rem', color: 'var(--muted)', transition: 'transform .2s', transform: isOpen ? 'rotate(90deg)' : '' }}>
                    ▶
                  </span>
                </div>
              </div>

              {isOpen && (
                <div style={{
                  marginTop: '1rem', padding: '1rem',
                  background: 'var(--surface, #1a1d27)', borderRadius: 8,
                  whiteSpace: 'pre-wrap', fontFamily: 'monospace', fontSize: '.82rem',
                  lineHeight: 1.6, color: 'var(--foreground, #c9d1d9)',
                  borderLeft: '3px solid var(--accent-green, #3fb950)'
                }}>
                  {ex.instructions}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
