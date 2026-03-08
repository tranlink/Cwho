import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStore } from '../hooks/useStorage';
import { topicMastery } from './Dashboard';

let DATA = { topics: {} };

export default function Progress() {
  const [dataLoaded, setDataLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    import('../data/content.js').then(m => {
      DATA = { topics: m.topics };
      setDataLoaded(true);
    });
  }, []);

  const progress = getStore('progress') || {};
  const dailyLog = getStore('dailyLog') || {};
  const quizHistory = getStore('quizHistory') || [];

  const allTopicKeys = Object.keys(DATA.topics);
  const topicCount = allTopicKeys.length;
  const studiedCount = allTopicKeys.filter(k => progress[k]).length;

  // Overall mastery
  const overallMastery = topicCount > 0
    ? Math.round(allTopicKeys.reduce((s, k) => s + topicMastery(progress[k] || null), 0) / topicCount * 100)
    : 0;
  const masteryColor = overallMastery >= 70 ? 'green' : overallMastery >= 50 ? 'yellow' : 'red';

  // Quiz accuracy
  const totalQCorrect = quizHistory.reduce((s, q) => s + (q.correct || 0), 0);
  const totalQTotal = quizHistory.reduce((s, q) => s + (q.total || 0), 0);
  const quizAccuracy = totalQTotal > 0 ? Math.round(totalQCorrect / totalQTotal * 100) : 0;

  // Group topics by WP
  const wpOrder = ['WP1', 'WP2', 'WP3', 'WP4', 'WP5', 'WP6', 'WP7', 'Extra'];
  const wpGroups = wpOrder.map(wp => {
    const topics = Object.entries(DATA.topics).filter(([, v]) => v.wp === wp);
    return { wp, label: wp === 'Extra' ? 'C Concepts' : wp, topics };
  }).filter(g => g.topics.length > 0);

  // Streak calculation
  const now = new Date();
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    if (dailyLog[key]?.completed) streak++;
    else if (i > 0) break;
  }

  const renderStreakCalendar = () => {
    const days = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const done = dailyLog[key]?.completed;
      days.push(<div key={key} className={`streak-day${done ? ' active' : ''}`}>{d.getDate()}</div>);
    }
    return <div className="streak-calendar">{days}</div>;
  };

  const getBarColor = (pct) => pct >= 70 ? 'green' : pct >= 50 ? 'yellow' : 'red';

  if (!dataLoaded) return <div className="fade-in text-center text-muted" style={{ padding: '4rem 1rem' }}>Loading…</div>;

  return (
    <div className="fade-in" style={{ maxWidth: 700, margin: '0 auto', padding: '1.5rem 1rem' }}>
      <h1 className="page-title">📈 Progress</h1>

      {/* Stats grid */}
      <div className="stats-grid mb-3">
        <div className="stat-card">
          <div className={`stat-value ${masteryColor}`}>{overallMastery}%</div>
          <div className="stat-label">Overall Mastery</div>
        </div>
        <div className="stat-card">
          <div className="stat-value accent">{studiedCount}/{topicCount}</div>
          <div className="stat-label">Topics Studied</div>
        </div>
        <div className="stat-card">
          <div className={`stat-value ${quizAccuracy >= 70 ? 'green' : quizAccuracy >= 50 ? 'yellow' : 'red'}`}>{quizAccuracy}%</div>
          <div className="stat-label">Quiz Accuracy</div>
        </div>
      </div>

      {/* Topic Mastery */}
      <div className="card mb-3">
        <div className="card-header">
          <h2 className="card-title">📊 Topic Mastery</h2>
        </div>
        {wpGroups.map(g => (
          <div key={g.wp} style={{ marginBottom: '1.25rem' }}>
            <div className="text-sm" style={{ fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>{g.label}</div>
            {g.topics.map(([key, meta]) => {
              const p = progress[key];
              const m = Math.round(topicMastery(p || null) * 100);
              const color = m > 0 ? getBarColor(m) : '';
              return (
                <div key={key} className="topic-bar">
                  <span className="topic-bar-label">{meta.label}</span>
                  <div className="topic-bar-wrapper">
                    <div className="progress-bar-container">
                      <div className={`progress-bar-fill${color ? ` ${color}` : ''}`} style={{ width: `${m}%` }} />
                    </div>
                  </div>
                  <span className="topic-bar-value">{m}%</span>
                  <button className="btn btn-sm btn-outline" onClick={() => navigate('/flashcards')}>Practice</button>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Streak */}
      <div className="card mb-3">
        <div className="card-header">
          <h2 className="card-title">🔥 Study Streak</h2>
        </div>
        <div className="stat-value green mb-2" style={{ fontSize: '2rem' }}>{streak} day{streak !== 1 ? 's' : ''}</div>
        {renderStreakCalendar()}
      </div>

      {/* Quiz History */}
      <div className="card mb-3">
        <div className="card-header">
          <h2 className="card-title">🕐 Recent Quizzes</h2>
        </div>
        {quizHistory.length === 0 ? (
          <p className="text-muted text-sm">No quizzes taken yet.</p>
        ) : (
          <div className="activity-list">
            {quizHistory.slice(-10).reverse().map((q, i) => {
              const pct = q.total > 0 ? Math.round(q.correct / q.total * 100) : 0;
              return (
                <div key={i} className="activity-item">
                  <span className="activity-icon">{pct >= 70 ? '🟢' : pct >= 50 ? '🟡' : '🔴'}</span>
                  <span className="activity-text">{q.correct}/{q.total} correct ({pct}%){q.topic ? ` — ${q.topic}` : ''}</span>
                  <span className="activity-time">{q.date || ''}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
