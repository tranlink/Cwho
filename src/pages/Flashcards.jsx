import { useState, useEffect, useCallback } from 'react';
import { getStore, setStore } from '../hooks/useStorage';
import { SM2 } from '../hooks/useSM2';

let DATA = { topics: {}, flashcards: [] };

function fisherYatesShuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Flashcards() {
  const [dataLoaded, setDataLoaded] = useState(false);
  const [phase, setPhase] = useState('setup');
  const [filterTopic, setFilterTopic] = useState('all');
  const [filterMode, setFilterMode] = useState('all');
  const [shouldShuffle, setShouldShuffle] = useState(false);
  const [deck, setDeck] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState([]);

  useEffect(() => {
    import('../data/content.js').then(m => {
      DATA = { topics: m.topics, flashcards: m.flashcards };
      setDataLoaded(true);
    });
  }, []);

  const availableCount = useCallback(() => {
    if (!dataLoaded) return { total: 0, due: 0 };
    const stored = getStore('flashcards') || {};
    let pool = DATA.flashcards.filter(c => filterTopic === 'all' || c.topic === filterTopic);
    const total = pool.length;
    const due = pool.filter(c => SM2.isDue(stored[c.id])).length;
    return { total, due };
  }, [filterTopic, dataLoaded]);

  const startDeck = () => {
    const stored = getStore('flashcards') || {};
    let pool = DATA.flashcards.filter(c => filterTopic === 'all' || c.topic === filterTopic);
    if (filterMode === 'due') {
      pool = pool.filter(c => SM2.isDue(stored[c.id]));
    } else if (filterMode === 'practice') {
      pool = pool.filter(c => {
        const s = stored[c.id];
        return s && s.reps === 0 && s.nextReview;
      });
    }
    if (pool.length === 0) return;
    if (shouldShuffle) pool = fisherYatesShuffle(pool);
    setDeck(pool);
    setIndex(0);
    setFlipped(false);
    setResults([]);
    setPhase('card');
  };

  const flip = useCallback(() => {
    if (phase === 'card' && !flipped) setFlipped(true);
  }, [phase, flipped]);

  const rateCard = useCallback((rating) => {
    const card = deck[index];
    if (!card) return;

    const stored = getStore('flashcards') || {};
    const state = stored[card.id] || SM2.defaultCard();
    stored[card.id] = SM2.update({ ...state }, rating);
    setStore('flashcards', stored);

    setResults(prev => [...prev, { card, gotIt: rating === 2 }]);

    if (index + 1 >= deck.length) {
      setPhase('results');
    } else {
      setIndex(index + 1);
      setFlipped(false);
    }
  }, [deck, index]);

  const goSetup = useCallback(() => {
    setPhase('setup');
    setDeck([]);
    setIndex(0);
    setFlipped(false);
    setResults([]);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

      if (phase === 'card') {
        if (e.code === 'Space') { e.preventDefault(); flip(); }
        else if (e.key === 'Escape') { e.preventDefault(); goSetup(); }
        else if (flipped && (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === '2')) { e.preventDefault(); rateCard(2); }
        else if (flipped && (e.key === 'ArrowLeft' || e.key === '1')) { e.preventDefault(); rateCard(0); }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [phase, flipped, flip, rateCard, goSetup]);

  const topicEntries = dataLoaded ? Object.entries(DATA.topics) : [];
  const counts = availableCount();

  /* ── SETUP PHASE ── */
  if (phase === 'setup') {
    return (
      <div className="fade-in">
        <h1 className="page-title">🃏 Flashcards</h1>

        <div className="filter-bar">
          <select className="select" value={filterTopic} onChange={e => setFilterTopic(e.target.value)}>
            <option value="all">All Topics</option>
            {topicEntries.map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>

          <select className="select" value={filterMode} onChange={e => setFilterMode(e.target.value)}>
            <option value="all">All Cards</option>
            <option value="due">Due for Review</option>
            <option value="practice">Need Practice</option>
          </select>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
            <input type="checkbox" checked={shouldShuffle} onChange={e => setShouldShuffle(e.target.checked)} />
            Shuffle
          </label>

          <button className="btn btn-primary" onClick={startDeck} disabled={counts.total === 0}>
            Start Deck
          </button>
        </div>

        <div className="card mt-3">
          <div className="card-header">
            <span className="card-title">🃏 Cards available: {counts.total} · Due for review: {counts.due}</span>
          </div>
        </div>
      </div>
    );
  }

  /* ── RESULTS PHASE ── */
  if (phase === 'results') {
    const gotRight = results.filter(r => r.gotIt);
    const missed = results.filter(r => !r.gotIt);
    const allCorrect = missed.length === 0;

    const retryMissed = () => {
      const missedCards = missed.map(r => r.card);
      if (missedCards.length === 0) return;
      setDeck(shouldShuffle ? fisherYatesShuffle(missedCards) : missedCards);
      setIndex(0);
      setFlipped(false);
      setResults([]);
      setPhase('card');
    };

    return (
      <div className="fade-in">
        <h1 className="page-title text-center">Deck Complete!</h1>

        <div className="text-center mb-3">
          <div className={`result-score ${allCorrect ? 'pass' : 'fail'}`}>
            {gotRight.length} / {results.length}
          </div>
          <p className="text-sm text-muted mt-1">Cards you got on the first try</p>
        </div>

        {missed.length > 0 && (
          <div className="card mb-3">
            <div className="card-header">
              <span className="card-title">Cards to Review</span>
            </div>
            <ul className="wrong-list">
              {missed.map((r, i) => (
                <li key={i}>
                  <strong>{r.card.q}</strong>
                  <span className="text-sm text-muted"> — {r.card.a}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="btn-row">
          {missed.length > 0 && (
            <button className="btn btn-danger" onClick={retryMissed}>Retry Missed</button>
          )}
          <button className="btn btn-primary" onClick={goSetup}>New Deck</button>
          <button className="btn btn-secondary" onClick={() => window.location.hash = '#/'}>Dashboard</button>
        </div>
      </div>
    );
  }

  /* ── CARD PHASE ── */
  const card = deck[index];
  const topic = card ? (DATA.topics[card.topic] || { label: card.topic }) : null;
  const progress = deck.length > 0 ? ((index + 1) / deck.length) * 100 : 0;

  return (
    <div className="fade-in">
      <div className="quiz-header">
        <span className="quiz-counter">Card {index + 1} of {deck.length}</span>
        {topic && <span className="quiz-topic-badge">{topic.label}</span>}
      </div>

      <div className="flashcard-progress">
        <div className="progress-bar-container">
          <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="flashcard-scene" onClick={flip} style={{ cursor: 'pointer' }}>
        <div className={`flashcard${flipped ? ' flipped' : ''}`}>
          <div className="flashcard-face flashcard-front">
            <span className="flashcard-label">Question</span>
            <div className="flashcard-content">{card?.q}</div>
          </div>
          <div className="flashcard-face flashcard-back">
            <span className="flashcard-label">Answer</span>
            <div className="flashcard-content">
              {card?.a}
              {card?.code && (
                <pre style={{ fontFamily: 'monospace', marginTop: '0.75rem', whiteSpace: 'pre-wrap', textAlign: 'left' }}>
                  {card.code}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>

      {!flipped && (
        <p className="text-center text-sm text-muted mt-1">Click card or press Space to flip</p>
      )}

      {flipped && (
        <>
          <div className="flashcard-actions mt-1">
            <button className="btn btn-danger" onClick={() => rateCard(0)}>✗ Need Practice</button>
            <button className="btn btn-success" onClick={() => rateCard(2)}>✓ Got It</button>
          </div>
          <p className="text-center text-sm text-muted mt-1">← Need Practice | Got It →</p>
        </>
      )}

      <div className="text-center mt-3">
        <button className="btn btn-sm btn-secondary" onClick={goSetup}>← Back to setup</button>
      </div>
    </div>
  );
}
