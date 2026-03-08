import { useMemo, useState, useEffect, useRef, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStore } from '../hooks/useStorage';
import { SM2 } from '../hooks/useSM2';
import { usePracticalResults } from '../hooks/usePractical';
import { EXERCISES_BY_WP, WP_LIST } from '../data/exercises';
import { TimerContext } from '../App';
import { formatTime } from '../hooks/useStudyTimer';

const MESSAGES = [
  "Every line of code you understand is a step forward.",
  "Progress matters more than perfection.",
  "Short sessions every day beat cramming every time.",
  "You've got this. Trust the process.",
  "Each card you review is one less thing to worry about.",
  "Review, rest, repeat — that's how memory works.",
];

function topicMastery(p) {
  if (!p) return 0;
  const r = p.recognition?.total > 0 ? p.recognition.correct / p.recognition.total : 0;
  const re = p.recall?.total > 0 ? p.recall.correct / p.recall.total : 0;
  const a = p.application?.total > 0 ? p.application.correct / p.application.total : 0;
  const mastery = r * 0.2 + re * 0.35 + a * 0.45;
  const days = p.lastSeen ? Math.max(0, (Date.now() - new Date(p.lastSeen)) / 86400000) : 0;
  const decay = Math.max(0.5, 1 - days * 0.03);
  return mastery * decay;
}

export { topicMastery };

export default function Dashboard() {
  const navigate = useNavigate();
  const student = getStore('student') || {};
  const progress = getStore('progress') || {};
  const history = getStore('quizHistory') || [];
  const sm2Data = getStore('sm2') || {};

  const [topics, setTopics] = useState({});
  const [flashcards, setFlashcards] = useState([]);
  const { data: practical, importJSON, wpSummary, overallPct } = usePracticalResults();
  const fileRef = useRef(null);
  const timer = useContext(TimerContext);

  useEffect(() => {
    import('../data/content.js').then(mod => {
      setTopics(mod.DATA.topics || {});
      setFlashcards(mod.DATA.flashcards || []);
    });
  }, []);

  const message = useMemo(() => MESSAGES[Math.floor(Math.random() * MESSAGES.length)], []);

  const wps = ['WP1', 'WP2', 'WP3', 'WP4', 'WP5', 'WP6', 'WP7'];

  // Readiness calculation
  const topicKeys = Object.keys(progress);
  const totalTopics = Object.keys(topics).length || 28;
  let covered = 0, totalMastery = 0;
  topicKeys.forEach(t => {
    const m = topicMastery(progress[t]);
    if (m > 0.5) covered++;
    totalMastery += m;
  });

  const topicCoverage = covered / totalTopics;
  const avgMastery = totalMastery / totalTopics;

  let recentCorrect = 0, recentTotal = 0;
  history.slice(-10).forEach(h => { recentCorrect += h.score || 0; recentTotal += h.total || 0; });
  const recentAccuracy = recentTotal > 0 ? recentCorrect / recentTotal : 0;
  const consistency = Math.min(1, (student.streak || 0) / 14);

  const practicalScore = overallPct / 100;
  const readiness = practical.exercises.length > 0
    ? Math.round(
        (topicCoverage * 0.15 + avgMastery * 0.20 + recentAccuracy * 0.15 + consistency * 0.10 + practicalScore * 0.40) * 100
      )
    : Math.round(
        (topicCoverage * 0.25 + avgMastery * 0.30 + recentAccuracy * 0.25 + consistency * 0.20) * 100
      );
  const readinessColor = readiness >= 60 ? 'green' : readiness >= 30 ? 'yellow' : 'red';

  const hours = timer ? Math.round(timer.allTimeMinutes / 60 * 10) / 10 : Math.round((student.totalStudyMinutes || 0) / 60 * 10) / 10;

  // Due flashcards
  const dueCount = flashcards.filter(c => SM2.isDue(sm2Data[c.id])).length;

  // WP topic bars
  const wpData = wps.map(wp => {
    const wpTopics = Object.entries(progress).filter(([k]) => k.startsWith(wp));
    const masteries = wpTopics.map(([, p]) => topicMastery(p));
    const avg = masteries.length ? masteries.reduce((a, b) => a + b, 0) / masteries.length : 0;
    return { wp, avg: Math.round(avg * 100) };
  });

  return (
    <div className="fade-in">
      <h1 className="page-title">📊 Dashboard</h1>

      {/* Stats grid */}
      <div className="stats-grid mb-3">
        <div className="stat-card">
          <div className={`stat-value ${readinessColor}`}>{readiness}%</div>
          <div className="stat-label">Exam Readiness</div>
        </div>
        <div className="stat-card">
          <div className="stat-value yellow">{dueCount}</div>
          <div className="stat-label">Due for Review</div>
        </div>
        <div className="stat-card" onClick={() => timer?.toggle()} style={{ cursor: timer ? 'pointer' : undefined }} title={timer ? (timer.isRunning ? 'Click to pause' : 'Click to resume') : ''}>
          <div className="stat-value cyan">
            {timer ? (timer.isRunning ? '▶' : '⏸') : ''} {timer ? formatTime(timer.sessionSeconds) : `${hours}h`}
          </div>
          <div className="stat-label">This Session</div>
        </div>
        <div className="stat-card">
          <div className="stat-value orange">{student.streak || 0}d</div>
          <div className="stat-label">Streak</div>
        </div>
        <div className="stat-card">
          <div className={`stat-value ${overallPct >= 80 ? 'green' : overallPct >= 40 ? 'yellow' : 'red'}`}>{overallPct}%</div>
          <div className="stat-label">Practical Tests</div>
        </div>
      </div>

      {/* Study Time card */}
      {timer && (
        <div className="card mb-3">
          <div className="card-header">
            <span className="card-title">⏱ Study Time</span>
            <button className="btn btn-outline btn-sm" onClick={() => timer.toggle()}
              style={{ minWidth: 80 }}>
              {timer.isRunning ? '⏸ Pause' : '▶ Resume'}
            </button>
          </div>
          {!timer.isRunning && (
            <div style={{ fontSize: '.78rem', color: 'var(--yellow)', marginBottom: '.5rem' }}>Timer paused</div>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '.6rem', marginBottom: '1rem' }}>
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 8, padding: '.5rem .75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--cyan)' }}>{formatTime(timer.sessionSeconds)}</div>
              <div style={{ fontSize: '.72rem', color: 'var(--text-secondary)' }}>This Session</div>
            </div>
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 8, padding: '.5rem .75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--green)' }}>{timer.todayMinutes}m</div>
              <div style={{ fontSize: '.72rem', color: 'var(--text-secondary)' }}>Today</div>
            </div>
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 8, padding: '.5rem .75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--yellow)' }}>{timer.weekMinutes}m</div>
              <div style={{ fontSize: '.72rem', color: 'var(--text-secondary)' }}>This Week</div>
            </div>
            <div style={{ background: 'var(--bg-tertiary)', borderRadius: 8, padding: '.5rem .75rem', textAlign: 'center' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--orange)' }}>{hours}h</div>
              <div style={{ fontSize: '.72rem', color: 'var(--text-secondary)' }}>All Time</div>
            </div>
          </div>
          {/* 7-day activity chart */}
          <div style={{ fontSize: '.78rem', color: 'var(--text-secondary)', marginBottom: '.4rem' }}>Last 7 days</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', height: 60 }}>
            {timer.dailyBreakdown.map(d => {
              const maxMin = Math.max(1, ...timer.dailyBreakdown.map(x => x.minutes));
              const barH = d.minutes > 0 ? Math.max(4, (d.minutes / maxMin) * 52) : 2;
              return (
                <div key={d.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <div style={{
                    width: '100%', maxWidth: 28, height: barH, borderRadius: 3,
                    background: d.minutes > 0 ? 'var(--cyan)' : 'var(--border)',
                    transition: 'height .4s ease',
                  }} />
                  <span style={{ fontSize: '.6rem', color: 'var(--text-muted)' }}>{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Due for Review card */}
      {dueCount > 0 && (
        <div className="card mb-3">
          <div className="card-header">
            <span className="card-title">🔔 Due for Review</span>
            <span className="badge badge-yellow">{dueCount}</span>
          </div>
          <p className="text-sm text-muted mb-2">
            You have {dueCount} flashcard{dueCount !== 1 ? 's' : ''} ready for review. Spaced repetition works best when you review on time.
          </p>
          <div className="btn-row">
            <button className="btn btn-primary" onClick={() => navigate('/flashcards')}>🃏 Review Flashcards</button>
            <button className="btn btn-outline" onClick={() => navigate('/quiz')}>📝 Start Quiz</button>
          </div>
        </div>
      )}

      {/* ═══ Practical Exercise Quest ═══ */}
      <div className="card mb-3">
        <div className="card-header">
          <span className="card-title">🏆 Exercise Quest</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
            <input type="file" accept=".json" ref={fileRef} style={{ display: 'none' }} onChange={e => {
              const f = e.target.files[0];
              if (!f) return;
              f.text().then(t => { const r = importJSON(t); if (!r.ok) alert('Bad JSON: ' + r.error); });
              e.target.value = '';
            }} />
            <button className="btn btn-outline btn-sm" onClick={() => fileRef.current?.click()}>Import results</button>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/exercises')}>Browse all</button>
          </div>
        </div>

        {(() => {
          /* Compute overall stats */
          const totalExercises = Object.values(EXERCISES_BY_WP).reduce((s, arr) => s + arr.length, 0);
          const completedExercises = practical.exercises.filter(e => e.passed === e.total && e.total > 0).length;
          const pct = totalExercises > 0 ? Math.round(completedExercises / totalExercises * 100) : 0;

          /* Rank system */
          const ranks = [
            { min: 0,   title: 'Beginner',       emoji: '🌱' },
            { min: 10,  title: 'Apprentice',      emoji: '🔧' },
            { min: 25,  title: 'Tinkerer',        emoji: '⚡' },
            { min: 50,  title: 'Craftsman',        emoji: '🛠️' },
            { min: 75,  title: 'Engineer',         emoji: '🏗️' },
            { min: 90,  title: 'Embedded Wizard',  emoji: '🧙' },
            { min: 100, title: 'Master Coder',     emoji: '👑' },
          ];
          const rank = [...ranks].reverse().find(r => pct >= r.min) || ranks[0];

          /* Progress ring */
          const ringSize = 110;
          const stroke = 8;
          const radius = (ringSize - stroke) / 2;
          const circumference = 2 * Math.PI * radius;
          const dashOffset = circumference - (pct / 100) * circumference;
          const ringColor = pct >= 80 ? 'var(--green)' : pct >= 40 ? 'var(--yellow)' : pct > 0 ? 'var(--orange)' : 'var(--border)';

          return (
            <>
              {/* Top: Ring + Rank + Stats */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {/* Circular progress ring */}
                <div style={{ position: 'relative', width: ringSize, height: ringSize, flexShrink: 0 }}>
                  <svg width={ringSize} height={ringSize} style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx={ringSize/2} cy={ringSize/2} r={radius}
                      fill="none" stroke="var(--bg-tertiary)" strokeWidth={stroke} />
                    <circle cx={ringSize/2} cy={ringSize/2} r={radius}
                      fill="none" stroke={ringColor} strokeWidth={stroke}
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      strokeDashoffset={dashOffset}
                      style={{ transition: 'stroke-dashoffset 0.8s ease' }} />
                  </svg>
                  <div style={{
                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700, color: ringColor }}>{pct}%</span>
                    <span style={{ fontSize: '.65rem', color: 'var(--text-secondary)' }}>{completedExercises}/{totalExercises}</span>
                  </div>
                </div>

                {/* Rank & fun stats */}
                <div style={{ flex: 1, minWidth: 160 }}>
                  <div style={{ fontSize: '1.3rem', marginBottom: '.25rem' }}>
                    {rank.emoji} <strong>{rank.title}</strong>
                  </div>
                  <div style={{ fontSize: '.82rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {completedExercises === 0
                      ? 'No exercises completed yet — begin your quest!'
                      : completedExercises === totalExercises
                      ? '🎉 All exercises completed! You are legendary!'
                      : `${totalExercises - completedExercises} exercises remaining. Keep going!`
                    }
                  </div>
                  {practical.timestamp && (
                    <div style={{ fontSize: '.72rem', color: 'var(--text-muted)', marginTop: '.25rem' }}>
                      Last import: {new Date(practical.timestamp).toLocaleString()}
                    </div>
                  )}
                </div>
              </div>

              {/* WP progress tiles */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
                gap: '.6rem'
              }}>
                {WP_LIST.map(wp => {
                  const wpExercises = EXERCISES_BY_WP[wp] || [];
                  const wpTotal = wpExercises.length;
                  const wpDone = wpExercises.filter(ex => {
                    const match = practical.exercises.find(
                      e => e.wp === wp && (e.exercise === ex.folder || e.path === `${wp}/${ex.folder}`)
                    );
                    return match && match.passed === match.total && match.total > 0;
                  }).length;
                  const wpPct = wpTotal > 0 ? Math.round(wpDone / wpTotal * 100) : 0;
                  const isComplete = wpDone === wpTotal;
                  const bgColor = isComplete
                    ? 'rgba(63,185,80,.08)'
                    : wpDone > 0
                    ? 'rgba(210,153,34,.06)'
                    : 'var(--bg-tertiary)';
                  const barColor = isComplete ? 'var(--green)' : wpDone > 0 ? 'var(--yellow)' : 'var(--border)';
                  const wpEmoji = isComplete ? '✅' : wpDone > 0 ? '🔨' : '📦';

                  return (
                    <div key={wp}
                      onClick={() => navigate('/exercises')}
                      style={{
                        background: bgColor, borderRadius: 8, padding: '.65rem .75rem',
                        border: `1px solid ${isComplete ? 'rgba(63,185,80,.25)' : 'var(--border)'}`,
                        cursor: 'pointer', transition: 'transform .15s, box-shadow .15s',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '.35rem' }}>
                        <strong style={{ fontSize: '.85rem' }}>{wpEmoji} {wp}</strong>
                        <span style={{ fontSize: '.72rem', color: 'var(--text-secondary)' }}>{wpDone}/{wpTotal}</span>
                      </div>
                      {/* Mini progress bar */}
                      <div style={{
                        height: 5, borderRadius: 3, background: 'var(--bg-primary)',
                        overflow: 'hidden'
                      }}>
                        <div style={{
                          height: '100%', borderRadius: 3, background: barColor,
                          width: `${wpPct}%`, transition: 'width 0.6s ease'
                        }} />
                      </div>
                      {isComplete && (
                        <div style={{ fontSize: '.68rem', color: 'var(--green)', marginTop: '.25rem', textAlign: 'center' }}>
                          Complete!
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Achievement badges */}
              {completedExercises > 0 && (
                <div style={{ marginTop: '.9rem', display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
                  {completedExercises >= 1 && (
                    <span className="badge badge-green" style={{ fontSize: '.72rem' }}>🎯 First Blood</span>
                  )}
                  {completedExercises >= 10 && (
                    <span className="badge badge-green" style={{ fontSize: '.72rem' }}>⚡ Double Digits</span>
                  )}
                  {completedExercises >= 20 && (
                    <span className="badge badge-green" style={{ fontSize: '.72rem' }}>🔥 Halfway Hero</span>
                  )}
                  {WP_LIST.some(wp => {
                    const exs = EXERCISES_BY_WP[wp] || [];
                    return exs.length > 0 && exs.every(ex => {
                      const m = practical.exercises.find(e => e.wp === wp && (e.exercise === ex.folder || e.path === `${wp}/${ex.folder}`));
                      return m && m.passed === m.total && m.total > 0;
                    });
                  }) && (
                    <span className="badge badge-cyan" style={{ fontSize: '.72rem' }}>🏅 WP Conqueror</span>
                  )}
                  {completedExercises === totalExercises && (
                    <span className="badge badge-orange" style={{ fontSize: '.72rem' }}>👑 Completionist</span>
                  )}
                </div>
              )}
            </>
          );
        })()}
      </div>

      {/* Weakest Topics card */}
      <div className="card mb-3">
        <div className="card-header">
          <span className="card-title">⚠️ Weakest Topics</span>
        </div>
        {wpData
          .slice()
          .sort((a, b) => a.avg - b.avg)
          .slice(0, 5)
          .map(w => {
            const prac = wpSummary[w.wp];
            const pracReady = prac && prac.pct === 100;
            const barColor = w.avg >= 60 ? 'green' : w.avg >= 30 ? 'yellow' : 'red';
            return (
              <div className="topic-bar" key={w.wp}>
                <span className="topic-bar-label">{w.wp}</span>
                <div className="topic-bar-wrapper">
                  <div className="progress-bar-container">
                    <div className={`progress-bar-fill ${barColor}`} style={{ width: `${w.avg}%` }} />
                  </div>
                </div>
                <span className="topic-bar-value">{w.avg}%</span>
                {pracReady
                  ? <span className="badge badge-green" style={{marginLeft:4}}>Code OK</span>
                  : <button className="btn btn-outline btn-sm" onClick={() => navigate('/quiz')}>Practice</button>
                }
              </div>
            );
          })}
      </div>

      {/* Quick Start card */}
      <div className="card mb-3">
        <div className="card-header">
          <span className="card-title">🚀 Quick Start</span>
        </div>
        <div className="btn-group">
          <button className="btn btn-primary" onClick={() => navigate('/daily')}>Start Daily Session</button>
          <button className="btn btn-secondary" onClick={() => navigate('/quiz')}>Quiz All</button>
          <button className="btn btn-secondary" onClick={() => navigate('/flashcards')}>Flashcards</button>
        </div>
      </div>

      {/* Motivational message */}
      <p className="text-sm text-muted text-center mt-3" style={{ fontStyle: 'italic' }}>
        {message}
      </p>
    </div>
  );
}
