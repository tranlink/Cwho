// ── Quiz / Practice Mode ──

const Quiz = {
  questions: [],
  index: 0,
  score: 0,
  answered: false,
  confidence: null,
  filterTopic: 'all',
  filterType: 'all',

  render() {
    const el = document.getElementById('view-quiz');
    const topics = Object.entries(DATA.topics);
    el.innerHTML = `
      <h1>Quiz & Practice</h1>
      <p class="subtitle">Test your knowledge. Immediate feedback with explanations.</p>
      <div class="fc-controls">
        <select id="qz-topic">
          <option value="all">All Topics</option>
          ${topics.map(([k,v])=>`<option value="${k}">${v.label}</option>`).join('')}
        </select>
        <select id="qz-type">
          <option value="all">All Types</option>
          <option value="mc">Multiple Choice</option>
          <option value="output">Code Output</option>
          <option value="bugfix">Bug Fix</option>
        </select>
        <button class="btn btn-primary" id="qz-start">Start Quiz</button>
        <button class="btn btn-secondary" id="qz-quick">Quick 5</button>
      </div>
      <div id="qz-area"></div>
    `;
    document.getElementById('qz-topic').onchange = e => { this.filterTopic = e.target.value; };
    document.getElementById('qz-type').onchange  = e => { this.filterType  = e.target.value; };
    document.getElementById('qz-start').onclick  = () => this.startQuiz(10);
    document.getElementById('qz-quick').onclick  = () => this.startQuiz(5);
    this.renderIntro();
  },

  renderIntro() {
    const area = document.getElementById('qz-area');
    if (!area) return;
    const history = App.getStore('quizHistory') || [];
    const last = history[history.length-1];
    area.innerHTML = `
      <div class="card mt-16">
        <h2>How it works</h2>
        <p>Answer multiple choice, code output, and bug-fix questions. About 1 in 5 asks your confidence — this helps catch gaps where you feel sure but got it wrong.</p>
        ${last ? `<p class="mt-8 encouraging">Last session: ${last.score}/${last.total} correct (${Math.round(last.score/last.total*100)}%)</p>` : ''}
      </div>
    `;
  },

  startQuiz(count) {
    let pool = DATA.quizQuestions.filter(q =>
      (this.filterTopic === 'all' || q.topic === this.filterTopic) &&
      (this.filterType  === 'all' || q.type  === this.filterType)
    );

    if (pool.length === 0) {
      document.getElementById('qz-area').innerHTML = '<div class="card mt-16"><p>No questions match your filters. Try different settings.</p></div>';
      return;
    }

    // Shuffle and take up to count
    pool = [...pool].sort(() => Math.random()-0.5).slice(0, Math.min(count, pool.length));
    this.questions = pool;
    this.index = 0;
    this.score = 0;
    this.renderQuestion();
  },

  renderQuestion() {
    const area = document.getElementById('qz-area');
    if (!area) return;

    if (this.index >= this.questions.length) {
      this.showResults();
      return;
    }

    const q = this.questions[this.index];
    this.answered = false;
    this.confidence = null;
    const showConfidence = Math.random() < 0.2;
    const topic = DATA.topics[q.topic] || { label: q.topic };

    area.innerHTML = `
      <div class="card mt-16">
        <div class="quiz-meta">
          <span>${topic.label} <span class="badge">${q.type}</span></span>
          <span>Question ${this.index+1} of ${this.questions.length} &nbsp;|&nbsp; Score: ${this.score}</span>
        </div>
        ${q.type === 'output' || q.type === 'bugfix' ? `<div class="quiz-code">${this.escapeHtml(this.extractCode(q.q))}</div>` : ''}
        <div class="quiz-question-text">${this.escapeHtml(this.extractQuestion(q.q, q.type))}</div>
        ${showConfidence ? `
          <div class="confidence-row">
            <span>How sure are you?</span>
            <button class="conf-btn" data-conf="sure">Pretty sure</button>
            <button class="conf-btn" data-conf="unsure">Not sure</button>
          </div>
        ` : ''}
        <div class="quiz-options" id="qz-options">
          ${q.options.map((o,i)=>`<button class="quiz-option" data-idx="${i}">${this.escapeHtml(o)}</button>`).join('')}
        </div>
        <div id="qz-feedback" class="quiz-feedback hidden"></div>
        <div style="margin-top:16px"><button class="btn btn-secondary hidden" id="qz-next">Next →</button></div>
      </div>
    `;

    area.querySelectorAll('.conf-btn').forEach(b => {
      b.onclick = () => {
        area.querySelectorAll('.conf-btn').forEach(x=>x.classList.remove('selected'));
        b.classList.add('selected');
        this.confidence = b.dataset.conf;
      };
    });

    area.querySelectorAll('.quiz-option').forEach(b => {
      b.onclick = () => this.answer(parseInt(b.dataset.idx), q);
    });
  },

  answer(chosen, q) {
    if (this.answered) return;
    this.answered = true;

    const correct = chosen === q.correct;
    if (correct) this.score++;

    // Update progress
    App.updateStore('progress', prog => {
      if (!prog[q.topic]) prog[q.topic] = { recognition:{correct:0,total:0}, recall:{correct:0,total:0}, application:{correct:0,total:0}, lastSeen:null };
      const layer = q.layer || (q.type === 'mc' ? 'recognition' : q.type === 'output' ? 'application' : 'recall');
      prog[q.topic][layer].total++;
      if (correct) prog[q.topic][layer].correct++;

      // Flag dangerous gap: confident + wrong
      if (this.confidence === 'sure' && !correct) {
        if (!prog[q.topic].dangerousGaps) prog[q.topic].dangerousGaps = 0;
        prog[q.topic].dangerousGaps++;
      }
      prog[q.topic].lastSeen = new Date().toISOString();
      return prog;
    });

    // Color options
    const area = document.getElementById('qz-area');
    area.querySelectorAll('.quiz-option').forEach((b, i) => {
      b.classList.add('disabled');
      if (i === q.correct) b.classList.add('correct');
      else if (i === chosen) b.classList.add('wrong');
    });

    // Show feedback
    const fb = document.getElementById('qz-feedback');
    fb.classList.remove('hidden');
    fb.className = `quiz-feedback ${correct ? 'correct' : 'wrong'}`;
    let msg = correct ? '✓ Correct! ' : '✗ Not quite. ';
    if (!correct && this.confidence === 'sure') {
      msg += '<strong>⚠️ You were confident but wrong — flag this topic for extra review.</strong> ';
    }
    msg += this.escapeHtml(q.explanation);
    fb.innerHTML = msg;

    // Show Next button
    const nextBtn = document.getElementById('qz-next');
    nextBtn.classList.remove('hidden');
    nextBtn.onclick = () => {
      this.index++;
      this.renderQuestion();
    };
  },

  showResults() {
    const area = document.getElementById('qz-area');
    const pct = Math.round(this.score / this.questions.length * 100);

    // Save to history
    App.updateStore('quizHistory', h => {
      h.push({ date: new Date().toISOString().slice(0,10), score: this.score, total: this.questions.length, pct });
      return h.slice(-50); // keep last 50 sessions
    });

    let msg = pct >= 80 ? 'Excellent! 🎉 You really know this material.'
            : pct >= 60 ? 'Good work! Review the ones you missed.'
            : pct >= 40 ? 'Getting there. Focus on the weak areas.'
            : 'Keep studying — flashcards will help build the foundation.';

    area.innerHTML = `
      <div class="card mt-16 quiz-score-display">
        <h2>Session Complete</h2>
        <div class="quiz-score-big">${this.score}/${this.questions.length}</div>
        <div style="font-size:1.2rem;color:var(--text-lt);margin-top:4px">${pct}% correct</div>
        <p class="encouraging mt-8">${msg}</p>
        <div style="margin-top:24px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn-primary" onclick="Quiz.startQuiz(10)">Another Round</button>
          <button class="btn btn-secondary" onclick="App.navigate('weakness')">Review Weak Areas</button>
          <button class="btn btn-secondary" onclick="App.navigate('flashcards')">Study Flashcards</button>
        </div>
      </div>
    `;
  },

  extractCode(q) {
    const lines = q.split('\n');
    return lines.slice(1).join('\n');
  },

  extractQuestion(q, type) {
    if (type === 'output' || type === 'bugfix') {
      return q.split('\n')[0];
    }
    return q;
  },

  escapeHtml(s) {
    if (!s) return '';
    return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
};
