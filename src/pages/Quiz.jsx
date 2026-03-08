import { useState, useEffect, useCallback } from 'react';
import { getStore, setStore, updateStore } from '../hooks/useStorage';

let DATA = { topics: {}, quizQuestions: [] };

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function parseQuestion(q) {
  if (!q) return { prompt: '', code: '' };
  const lines = q.split('\n');
  if (lines.length > 1) return { prompt: lines[0], code: lines.slice(1).join('\n') };
  return { prompt: q, code: '' };
}

export default function Quiz() {
  const [dataLoaded, setDataLoaded] = useState(false);
  const [phase, setPhase] = useState('setup');
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [results, setResults] = useState([]);

  const [filterTopic, setFilterTopic] = useState('all');
  const [filterMode, setFilterMode] = useState('all');
  const [filterCount, setFilterCount] = useState('10');
  const [bannerOpen, setBannerOpen] = useState(() => {
    const saved = getStore('quizBannerOpen');
    return saved !== null ? saved : true;
  });

  useEffect(() => {
    import('../data/content.js').then(m => {
      DATA = { topics: m.DATA?.topics || m.topics || {}, quizQuestions: m.DATA?.quizQuestions || m.quizQuestions || [] };
      setDataLoaded(true);
    });
  }, []);

  const toggleBanner = () => {
    setBannerOpen(prev => {
      setStore('quizBannerOpen', !prev);
      return !prev;
    });
  };

  const getAvailablePool = useCallback(() => {
    const progress = getStore('progress') || {};
    let pool = DATA.quizQuestions.filter(q =>
      filterTopic === 'all' || q.topic === filterTopic
    );
    if (filterMode === 'due') {
      pool = pool.filter(q => {
        const p = progress[q.topic];
        if (!p || !p.lastSeen) return true;
        const daysSince = (Date.now() - new Date(p.lastSeen).getTime()) / 86400000;
        return daysSince >= 1;
      });
    } else if (filterMode === 'wrong') {
      const history = getStore('quizResults') || [];
      const wrongIds = new Set(history.filter(r => !r.correct).map(r => r.id));
      pool = pool.filter(q => wrongIds.has(q.id));
    }
    return pool;
  }, [filterTopic, filterMode]);

  const getDueCount = useCallback(() => {
    const progress = getStore('progress') || {};
    return DATA.quizQuestions.filter(q => {
      if (filterTopic !== 'all' && q.topic !== filterTopic) return false;
      const p = progress[q.topic];
      if (!p || !p.lastSeen) return true;
      return (Date.now() - new Date(p.lastSeen).getTime()) / 86400000 >= 1;
    }).length;
  }, [filterTopic]);

  const startQuiz = () => {
    let pool = getAvailablePool();
    if (pool.length === 0) return;
    pool = shuffle(pool);
    const count = filterCount === 'all' ? pool.length : Math.min(parseInt(filterCount), pool.length);
    pool = pool.slice(0, count);
    setQuestions(pool);
    setResults([]);
    setIndex(0);
    setScore(0);
    setAnswered(false);
    setChosen(null);
    setPhase('active');
  };

  const selectOption = (idx) => {
    if (answered) return;
    setChosen(idx);
  };

  const submitAnswer = () => {
    if (chosen === null || answered) return;
    setAnswered(true);
    const q = questions[index];
    const isCorrect = chosen === q.correct;
    if (isCorrect) setScore(s => s + 1);

    setResults(prev => [...prev, { id: q.id, topic: q.topic, correct: isCorrect, chosen, expected: q.correct, question: q.q }]);

    updateStore('progress', prog => {
      if (!prog) prog = {};
      if (!prog[q.topic]) prog[q.topic] = { recognition: { correct: 0, total: 0 }, recall: { correct: 0, total: 0 }, application: { correct: 0, total: 0 }, lastSeen: null };
      const layer = q.layer || (q.type === 'mc' ? 'recognition' : q.type === 'output' ? 'application' : 'recall');
      prog[q.topic][layer].total++;
      if (isCorrect) prog[q.topic][layer].correct++;
      prog[q.topic].lastSeen = new Date().toISOString();
      return prog;
    });

    updateStore('quizResults', prev => {
      if (!prev) prev = [];
      prev.push({ id: q.id, correct: isCorrect, date: new Date().toISOString() });
      return prev.slice(-200);
    });
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      const pct = Math.round(score / questions.length * 100);
      updateStore('quizHistory', h => {
        if (!h) h = [];
        h.push({ date: new Date().toISOString().slice(0, 10), score, total: questions.length, pct });
        return h.slice(-50);
      });
      setPhase('results');
    } else {
      setIndex(index + 1);
      setAnswered(false);
      setChosen(null);
    }
  };

  const retryWrong = () => {
    const wrongQs = results.filter(r => !r.correct).map(r => questions.find(q => q.id === r.id)).filter(Boolean);
    if (wrongQs.length === 0) return;
    setQuestions(shuffle(wrongQs));
    setResults([]);
    setIndex(0);
    setScore(0);
    setAnswered(false);
    setChosen(null);
    setPhase('active');
  };

  useEffect(() => {
    const handler = (e) => {
      if (phase !== 'active') {
        if (e.key === 'Escape' && phase === 'results') setPhase('setup');
        return;
      }
      const q = questions[index];
      if (!q) return;
      if (e.key >= '1' && e.key <= '4') {
        const optIdx = parseInt(e.key) - 1;
        if (optIdx < q.options.length && !answered) selectOption(optIdx);
      } else if (e.key === 'Enter') {
        if (!answered && chosen !== null) submitAnswer();
        else if (answered) next();
      } else if (e.key === 'Escape') {
        setPhase('setup');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase, questions, index, answered, chosen]);

  const topicEntries = Object.entries(DATA.topics);
  const q = questions[index];

  // ── Setup Phase ──
  if (phase === 'setup') {
    const pool = getAvailablePool();
    const dueCount = getDueCount();
    return (
      <div className="fade-in">
        <h1 className="page-title">📝 Quiz</h1>

        <div className="card mb-3">
          <div className="filter-bar">
            <select className="select" value={filterTopic} onChange={e => setFilterTopic(e.target.value)}>
              <option value="all">All Topics</option>
              {topicEntries.map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
            <select className="select" value={filterMode} onChange={e => setFilterMode(e.target.value)}>
              <option value="all">All</option>
              <option value="due">Due for Review</option>
              <option value="wrong">Wrong Answers Only</option>
            </select>
            <select className="select" value={filterCount} onChange={e => setFilterCount(e.target.value)}>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="20">20</option>
              <option value="all">All</option>
            </select>
            <button className="btn btn-primary" onClick={startQuiz} disabled={pool.length === 0}>
              Start Quiz
            </button>
          </div>
        </div>

        <div className="card">
          <p className="text-sm text-muted">📊 Questions available: {pool.length} · Due: {dueCount}</p>
        </div>
      </div>
    );
  }

  // ── Results Phase ──
  if (phase === 'results') {
    const pct = Math.round(score / questions.length * 100);
    const pass = pct >= 70;

    const topicMap = {};
    results.forEach(r => {
      if (!topicMap[r.topic]) topicMap[r.topic] = { correct: 0, total: 0 };
      topicMap[r.topic].total++;
      if (r.correct) topicMap[r.topic].correct++;
    });

    const wrongResults = results.filter(r => !r.correct);

    return (
      <div className="fade-in">
        <div className="text-center mb-3">
          <h1 className="page-title">Quiz Complete!</h1>
          <div className={`result-score ${pass ? 'pass' : 'fail'}`}>
            {score} / {questions.length} ({pct}%)
          </div>
        </div>

        {Object.keys(topicMap).length > 0 && (
          <div className="card mb-3">
            <div className="card-header">
              <span className="card-title">📊 Topic Breakdown</span>
            </div>
            {Object.entries(topicMap).map(([topic, data]) => {
              const topicPct = Math.round((data.correct / data.total) * 100);
              const label = DATA.topics[topic]?.label || topic;
              return (
                <div className="topic-bar" key={topic}>
                  <span className="topic-bar-label">{label}</span>
                  <div className="topic-bar-wrapper">
                    <div
                      className={`progress-bar-fill ${topicPct >= 70 ? 'green' : topicPct >= 40 ? 'yellow' : 'red'}`}
                      style={{ '--pct': `${topicPct}%` }}
                    />
                  </div>
                  <span className="topic-bar-value">{data.correct}/{data.total}</span>
                </div>
              );
            })}
          </div>
        )}

        {wrongResults.length > 0 && (
          <div className="card mb-3">
            <div className="card-header">
              <span className="card-title">❌ Wrong Answers</span>
            </div>
            <ul className="wrong-list">
              {wrongResults.map((r, i) => {
                const orig = questions.find(q => q.id === r.id);
                return (
                  <li key={i}>
                    <strong>{parseQuestion(r.question).prompt}</strong>
                    <br />
                    Your answer: {orig?.options[r.chosen]} — Correct: {orig?.options[r.expected]}
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="btn-row">
          {wrongResults.length > 0 && (
            <button className="btn btn-danger" onClick={retryWrong}>Retry Wrong</button>
          )}
          <button className="btn btn-primary" onClick={() => setPhase('setup')}>New Quiz</button>
          <button className="btn btn-outline" onClick={() => window.location.hash = '#/'}>Dashboard</button>
        </div>
      </div>
    );
  }

  // ── Active Phase ──
  const topic = DATA.topics[q?.topic] || { label: q?.topic };
  const isCorrect = chosen === q?.correct;
  const { prompt, code } = parseQuestion(q?.q);
  const progressPct = ((index + (answered ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="fade-in">
      <details className="strategy-banner" open={bannerOpen || undefined} onToggle={toggleBanner}>
        <summary>💡 Exam Strategy</summary>
        <div className="banner-content">
          Read the question LAST sentence first → then read scenario → eliminate 2 wrong → pick most specific
        </div>
      </details>

      <div className="quiz-header">
        <span className="quiz-counter">Question {index + 1} of {questions.length}</span>
        <span className="quiz-topic-badge">{topic.label}</span>
      </div>

      <div className="progress-bar-container">
        <div className="progress-bar-fill green" style={{ width: `${progressPct}%` }} />
      </div>

      <div className="question-text" style={{ whiteSpace: 'pre-line' }}>{prompt}</div>

      {code && (
        <pre className="option-code" style={{ marginBottom: '1.25rem' }}><code>{code}</code></pre>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
        {q?.options.map((o, i) => {
          let cls = 'quiz-option';
          if (answered) {
            if (i === q.correct) cls += ' correct';
            else if (i === chosen) cls += ' wrong';
          } else if (i === chosen) {
            cls += ' selected';
          }
          return (
            <button key={i} className={cls} onClick={() => selectOption(i)} disabled={answered}>
              <span className="option-letter">{LETTERS[i]}.</span>
              <span className="option-text">{o}</span>
              {answered && i === q.correct && <span className="option-indicator">✓</span>}
              {answered && i === chosen && i !== q.correct && <span className="option-indicator">✗</span>}
            </button>
          );
        })}
      </div>

      <div className="btn-row">
        {!answered && (
          <button className="btn btn-primary" disabled={chosen === null} onClick={submitAnswer}>
            Submit
          </button>
        )}
        {answered && (
          <button className="btn btn-primary" onClick={next}>
            {index + 1 >= questions.length ? 'See Results →' : 'Next →'}
          </button>
        )}
      </div>

      {answered && (
        <div className="explanation-box">
          <strong>💡 Explanation</strong>
          <p style={{ marginTop: '0.5rem' }}>
            {isCorrect ? '✓ Correct! ' : '✗ Incorrect. '}
            {q.explanation}
          </p>
        </div>
      )}

      <p className="text-sm text-muted" style={{ marginTop: '1rem' }}>Press 1–4 to select, Enter to submit</p>
    </div>
  );
}
