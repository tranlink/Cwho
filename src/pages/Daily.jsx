import { useState, useEffect } from 'react';
import { getStore, setStore, updateStore } from '../hooks/useStorage';
import { SM2 } from '../hooks/useSM2';
import { topicMastery } from './Dashboard';

let DATA = { topics: {}, flashcards: [], quizQuestions: [], CHALLENGES: [] };

export default function Daily() {
  const [dataLoaded, setDataLoaded] = useState(false);
  const [session, setSession] = useState(null);
  const [phase, setPhase] = useState('cards');
  const [cardIdx, setCardIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [qScore, setQScore] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [qAnswered, setQAnswered] = useState(false);
  const [qChosen, setQChosen] = useState(null);

  useEffect(() => {
    import('../data/content.js').then(m => {
      DATA = { topics: m.topics, flashcards: m.flashcards, quizQuestions: m.quizQuestions, CHALLENGES: m.CHALLENGES };
      setDataLoaded(true);
    });
  }, []);

  const today = new Date().toISOString().slice(0, 10);
  const dailyLog = getStore('dailyLog') || {};
  const todayDone = dailyLog[today]?.completed;

  useEffect(() => {
    if (dataLoaded && !todayDone && !session) {
      generateSession();
    }
  }, [dataLoaded, todayDone]);

  const generateSession = () => {
    const progress = getStore('progress') || {};
    const stored = getStore('flashcards') || {};

    const topicScores = Object.entries(DATA.topics).map(([key]) => ({
      key, mastery: topicMastery(progress[key] || null)
    })).sort((a, b) => a.mastery - b.mastery);

    const weakTopics = topicScores.slice(0, 4).map(t => t.key);

    const dueCards = DATA.flashcards.filter(c => SM2.isDue(stored[c.id]));
    const weakDue = dueCards.filter(c => weakTopics.includes(c.topic));
    const otherDue = dueCards.filter(c => !weakTopics.includes(c.topic));
    const cards = [...weakDue, ...otherDue].slice(0, 5);

    let qPool = DATA.quizQuestions.filter(q => weakTopics.includes(q.topic));
    if (qPool.length < 3) qPool = [...qPool, ...DATA.quizQuestions.filter(q => !weakTopics.includes(q.topic))];
    const questions = [...qPool].sort(() => Math.random() - 0.5).slice(0, 5);

    const challenge = DATA.CHALLENGES.length
      ? DATA.CHALLENGES[Math.floor(Math.random() * DATA.CHALLENGES.length)]
      : { id: 'ch0', type: 'trace', prompt: 'No challenges available.', answer: '' };

    setSession({ cards, questions, challenge, start: Date.now() });
    setPhase('cards');
    setCardIdx(0);
    setQIdx(0);
    setQScore(0);
    setFlipped(false);
    setQAnswered(false);
    setQChosen(null);
  };

  const rateCard = (r) => {
    const card = session.cards[cardIdx];
    const stored = getStore('flashcards') || {};
    const state = stored[card.id] || SM2.defaultCard();
    stored[card.id] = SM2.update({ ...state }, r);
    setStore('flashcards', stored);

    if (cardIdx + 1 >= session.cards.length) {
      setPhase('questions');
      setQIdx(0);
    } else {
      setCardIdx(cardIdx + 1);
      setFlipped(false);
    }
  };

  const answerQ = (idx) => {
    if (qAnswered) return;
    setQAnswered(true);
    setQChosen(idx);
    const q = session.questions[qIdx];
    if (idx === q.correct) setQScore(s => s + 1);
  };

  const nextQ = () => {
    if (qIdx + 1 >= session.questions.length) {
      setPhase('challenge');
    } else {
      setQIdx(qIdx + 1);
      setQAnswered(false);
      setQChosen(null);
    }
  };

  const completeSession = () => {
    const mins = Math.round((Date.now() - session.start) / 60000);
    updateStore('dailyLog', log => {
      if (!log) log = {};
      log[today] = { completed: true, questionsAnswered: session.questions.length, cardsReviewed: session.cards.length, minutesSpent: mins };
      return log;
    });
    setPhase('done');
  };

  const LETTERS = ['A', 'B', 'C', 'D'];

  const renderCalendar = () => {
    const days = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const done = dailyLog[key]?.completed;
      days.push(
        <div key={key} className={`streak-day${done ? ' active' : ''}`}>
          {d.getDate()}
        </div>
      );
    }
    return <div className="streak-calendar">{days}</div>;
  };

  // Already done today
  if (todayDone && phase !== 'done') {
    return (
      <div className="fade-in" style={{ maxWidth: 600, margin: '0 auto', padding: '2rem 1rem' }}>
        <div className="text-center">
          <div style={{ fontSize: '2.5rem' }} className="mb-2">✓</div>
          <h1 className="page-title" style={{ color: 'var(--green)' }}>Done for today!</h1>
          <p className="text-muted mb-3">Consistency is everything. See you tomorrow!</p>
          <button onClick={generateSession} className="btn btn-outline mb-3">Study more anyway</button>
          {renderCalendar()}
        </div>
      </div>
    );
  }

  if (!session) return <div className="fade-in text-center text-muted" style={{ padding: '4rem 1rem' }}>Loading…</div>;

  // Card phase
  if (phase === 'cards') {
    const card = session.cards[cardIdx];
    if (!card) { setPhase('questions'); return null; }
    const topic = DATA.topics[card.topic] || { label: card.topic };
    return (
      <div className="fade-in" style={{ maxWidth: 600, margin: '0 auto', padding: '1rem' }}>
        <div className="quiz-header mb-3">
          <span className="quiz-counter">Flashcard {cardIdx + 1} of {session.cards.length}</span>
          <span className="quiz-topic-badge">{topic.label}</span>
        </div>

        <div className="flashcard-scene" onClick={() => !flipped && setFlipped(true)} style={{ cursor: 'pointer' }}>
          <div className={`flashcard${flipped ? ' flipped' : ''}`}>
            <div className="flashcard-face flashcard-front">
              <span className="flashcard-label">Question</span>
              <div className="flashcard-content">{card.q}</div>
              <span className="text-muted text-sm mt-2">Tap to reveal</span>
            </div>
            <div className="flashcard-face flashcard-back">
              <span className="flashcard-label">Answer</span>
              <div className="flashcard-content">{card.a}</div>
            </div>
          </div>
        </div>

        {flipped && (
          <div className="flashcard-actions">
            <button onClick={() => rateCard(0)} className="btn btn-danger btn-sm">Need Practice</button>
            <button onClick={() => rateCard(1)} className="btn btn-secondary btn-sm" style={{ borderColor: 'var(--yellow)', color: 'var(--yellow)' }}>Almost</button>
            <button onClick={() => rateCard(2)} className="btn btn-success btn-sm">Got It</button>
          </div>
        )}

        <SessionProgress cards={session.cards.length} cardsDone={cardIdx} questions={session.questions.length} qDone={0} />
      </div>
    );
  }

  // Question phase
  if (phase === 'questions') {
    const q = session.questions[qIdx];
    if (!q) { setPhase('challenge'); return null; }
    const topic = DATA.topics[q.topic] || { label: q.topic };
    const isCorrect = qChosen === q.correct;

    return (
      <div className="fade-in" style={{ maxWidth: 600, margin: '0 auto', padding: '1rem' }}>
        <div className="quiz-header mb-3">
          <span className="quiz-counter">Question {qIdx + 1} of {session.questions.length} · Score: {qScore}</span>
          <span className="quiz-topic-badge">{topic.label}</span>
        </div>

        {(q.type === 'output' || q.type === 'bugfix') && (
          <pre style={{
            background: 'var(--bg-tertiary)', borderRadius: 'var(--radius)',
            padding: '0.75rem 1rem', fontSize: '0.8rem', color: 'var(--text-secondary)',
            fontFamily: 'monospace', overflowX: 'auto', whiteSpace: 'pre', marginBottom: '0.75rem'
          }}>{q.q.split('\n').slice(1).join('\n')}</pre>
        )}

        <div className="question-text mb-3">{q.type !== 'mc' ? q.q.split('\n')[0] : q.q}</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {q.options.map((o, i) => {
            let cls = 'quiz-option';
            if (qAnswered) {
              if (i === q.correct) cls += ' correct';
              else if (i === qChosen) cls += ' wrong';
            } else if (i === qChosen) {
              cls += ' selected';
            }
            return (
              <button key={i} onClick={() => answerQ(i)} disabled={qAnswered} className={cls}>
                <span className="option-letter">{LETTERS[i]}</span>
                <span className="option-text">{o}</span>
                {qAnswered && i === q.correct && <span className="option-indicator">✓</span>}
                {qAnswered && i === qChosen && i !== q.correct && <span className="option-indicator">✗</span>}
              </button>
            );
          })}
        </div>

        {qAnswered && (
          <div className="explanation-box mt-2">
            <div className="explanation-title">{isCorrect ? '✓ Correct!' : '✗ Incorrect'}</div>
            {q.explanation}
          </div>
        )}

        {qAnswered && (
          <div className="mt-2" style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button onClick={nextQ} className="btn btn-primary">Next →</button>
          </div>
        )}

        <SessionProgress cards={session.cards.length} cardsDone={session.cards.length} questions={session.questions.length} qDone={qIdx} />
      </div>
    );
  }

  // Challenge phase
  if (phase === 'challenge') {
    const ch = session.challenge;
    const lines = (ch?.prompt || '').split('\n');
    const title = lines[0];
    const code = lines.length > 1 ? lines.slice(1).join('\n').trim() : '';
    return (
      <div className="fade-in" style={{ maxWidth: 600, margin: '0 auto', padding: '1.5rem 1rem' }}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">💻 Coding Challenge</h2>
            <span className="badge badge-blue">{ch?.type}</span>
          </div>
          <div className="question-text mb-3">{title}</div>
          {code && (
            <pre style={{
              background: 'var(--bg-tertiary)', borderRadius: 'var(--radius)',
              padding: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)',
              fontFamily: 'monospace', overflowX: 'auto', whiteSpace: 'pre', marginBottom: '1rem'
            }}>{code}</pre>
          )}
          <details style={{ marginBottom: '1rem' }}>
            <summary style={{ fontSize: '0.875rem', color: 'var(--text-muted)', cursor: 'pointer' }}>Show answer</summary>
            <div className="explanation-box mt-1" style={{ fontFamily: 'monospace' }}>{ch?.answer}</div>
          </details>
          <button onClick={completeSession} className="btn btn-success" style={{ width: '100%' }}>Done! ✓</button>
        </div>
      </div>
    );
  }

  // Done phase
  if (phase === 'done') {
    return (
      <div className="fade-in" style={{ maxWidth: 600, margin: '0 auto', padding: '2rem 1rem' }}>
        <div className="text-center">
          <div style={{ fontSize: '2.5rem' }} className="mb-2">🎉</div>
          <h1 className="page-title" style={{ color: 'var(--green)' }}>Session complete!</h1>
          <div className="stats-grid mb-3">
            <div className="stat-card">
              <div className="stat-value accent">{session.cards.length}</div>
              <div className="stat-label">Cards Reviewed</div>
            </div>
            <div className="stat-card">
              <div className={`stat-value ${qScore >= session.questions.length * 0.7 ? 'green' : qScore >= session.questions.length * 0.5 ? 'yellow' : 'red'}`}>
                {qScore}/{session.questions.length}
              </div>
              <div className="stat-label">Quiz Score</div>
            </div>
          </div>
          <p className="text-muted mb-3" style={{ fontStyle: 'italic' }}>Great work. Consistency is your superpower.</p>
          {renderCalendar()}
        </div>
      </div>
    );
  }

  return null;
}

function SessionProgress({ cards, cardsDone, questions, qDone }) {
  const total = cards + questions + 1;
  const done = cardsDone + qDone;
  const pct = Math.round((done / total) * 100);
  return (
    <div className="mt-3" style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
        <span className="text-sm text-muted">
          🃏 {cardsDone}/{cards} cards · ❓ {qDone}/{questions} questions · 💻 challenge
        </span>
        <span className="text-sm text-muted">{pct}%</span>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar-fill green" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
