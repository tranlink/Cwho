// ── Flashcards with SM-2 Spaced Repetition ──

const Flashcards = {
  cards: [],
  index: 0,
  flipped: false,
  filterTopic: 'all',
  filterMode: 'due', // 'due' | 'all'

  render() {
    const el = document.getElementById('view-flashcards');
    const topics = Object.entries(DATA.topics);
    el.innerHTML = `
      <h1>Flashcards</h1>
      <p class="subtitle">Flip the card, rate how well you knew it. SM-2 schedules reviews automatically.</p>
      <div class="fc-controls">
        <select id="fc-topic">
          <option value="all">All Topics</option>
          ${topics.map(([k,v])=>`<option value="${k}">${v.label}</option>`).join('')}
        </select>
        <select id="fc-mode">
          <option value="due">Due for review</option>
          <option value="all">All cards</option>
        </select>
        <button class="btn btn-secondary" id="fc-shuffle">Shuffle</button>
        <span id="fc-count" style="color:var(--text-lt);font-size:0.85rem;margin-left:auto"></span>
      </div>
      <div class="fc-progress-info" id="fc-progress-info"></div>
      <div class="fc-scene" id="fc-scene">
        <div class="fc-card" id="fc-card">
          <div class="fc-front"><div class="tag" id="fc-tag"></div><div class="question" id="fc-q"></div><div class="fc-hint">Tap to reveal</div></div>
          <div class="fc-back"><div class="tag" id="fc-tag2"></div><div class="answer" id="fc-a"></div></div>
        </div>
      </div>
      <div class="fc-rating" id="fc-rating" style="display:none">
        <button class="btn btn-secondary" onclick="Flashcards.rate(0)">No idea 😕</button>
        <button class="btn btn-amber"     onclick="Flashcards.rate(1)">Almost 🤔</button>
        <button class="btn btn-primary"   onclick="Flashcards.rate(2)">Got it ✓</button>
      </div>
      <div id="fc-done" class="hidden text-center" style="padding:40px 0">
        <h2 style="color:var(--sage-dk)">Session complete!</h2>
        <p class="mt-8">All due cards reviewed. Come back tomorrow for more.</p>
        <button class="btn btn-primary mt-16" onclick="Flashcards.filterMode='all';Flashcards.loadCards()">Review all cards anyway</button>
      </div>
    `;

    document.getElementById('fc-topic').onchange = e => { this.filterTopic = e.target.value; this.loadCards(); };
    document.getElementById('fc-mode').onchange  = e => { this.filterMode  = e.target.value; this.loadCards(); };
    document.getElementById('fc-shuffle').onclick = () => this.shuffle();
    document.getElementById('fc-scene').onclick   = () => this.flip();

    this.loadCards();
  },

  loadCards() {
    const stored = App.getStore('flashcards') || {};
    let cards = DATA.flashcards.filter(c => this.filterTopic === 'all' || c.topic === this.filterTopic);

    if (this.filterMode === 'due') {
      cards = cards.filter(c => {
        const s = stored[c.id];
        if (!s) return true; // never reviewed
        return SM2.isDue(s);
      });
    }

    this.cards = cards;
    this.index = 0;
    this.updateCount();
    this.showCard();
  },

  shuffle() {
    for (let i = this.cards.length-1; i > 0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
    this.index = 0;
    this.showCard();
  },

  updateCount() {
    const el = document.getElementById('fc-count');
    if (el) el.textContent = `${this.cards.length} card${this.cards.length !== 1 ? 's' : ''}`;
  },

  showCard() {
    const done = document.getElementById('fc-done');
    const scene = document.getElementById('fc-scene');
    const rating = document.getElementById('fc-rating');
    const info = document.getElementById('fc-progress-info');

    if (this.cards.length === 0) {
      scene.style.display = 'none';
      if (rating) rating.style.display = 'none';
      done.classList.remove('hidden');
      if (info) info.textContent = '';
      return;
    }

    done.classList.add('hidden');
    scene.style.display = '';

    const card = this.cards[this.index];
    if (!card) return;

    // Reset flip
    const fcCard = document.getElementById('fc-card');
    fcCard.classList.remove('flipped');
    this.flipped = false;
    if (rating) rating.style.display = 'none';

    const topic = DATA.topics[card.topic] || { label: card.topic };
    document.getElementById('fc-tag').textContent  = topic.label;
    document.getElementById('fc-tag2').textContent = topic.label;
    document.getElementById('fc-q').textContent    = card.q;

    const backEl = document.getElementById('fc-a');
    if (card.code) {
      backEl.innerHTML = `<span>${card.a}</span><pre>${card.code}</pre>`;
    } else {
      backEl.textContent = card.a;
    }

    if (info) info.textContent = `Card ${this.index + 1} of ${this.cards.length}`;
  },

  flip() {
    if (this.cards.length === 0) return;
    const fcCard = document.getElementById('fc-card');
    const rating = document.getElementById('fc-rating');
    if (!this.flipped) {
      fcCard.classList.add('flipped');
      this.flipped = true;
      if (rating) rating.style.display = 'flex';
    }
  },

  rate(r) {
    const card = this.cards[this.index];
    if (!card) return;

    const stored = App.getStore('flashcards') || {};
    const state = stored[card.id] || { interval:1, easeFactor:2.5, nextReview:'', reps:0 };
    stored[card.id] = SM2.update(state, r);
    App.setStore('flashcards', stored);

    // Update progress recall layer
    App.updateStore('progress', prog => {
      if (!prog[card.topic]) prog[card.topic] = { recognition:{correct:0,total:0}, recall:{correct:0,total:0}, application:{correct:0,total:0}, lastSeen: null };
      prog[card.topic].recall.total++;
      if (r === 2) prog[card.topic].recall.correct++;
      prog[card.topic].lastSeen = new Date().toISOString();
      return prog;
    });

    this.index++;
    if (this.index >= this.cards.length) {
      // Loop back or show done
      this.index = 0;
      this.loadCards();
    } else {
      this.showCard();
    }
  }
};
