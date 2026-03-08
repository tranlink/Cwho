// ── Daily Assignment Engine ──

const Daily = {
  session: null,

  render() {
    const el = document.getElementById('view-daily');
    const today = new Date().toISOString().slice(0,10);
    const dailyLog = App.getStore('dailyLog') || {};

    if (dailyLog[today]?.completed) {
      el.innerHTML = `
        <h1>Today's Session</h1>
        <div class="card" style="text-align:center;padding:40px">
          <div style="font-size:3rem">✓</div>
          <h2 style="color:var(--sage-dk);margin-top:12px">Done for today!</h2>
          <p class="mt-8">You've completed today's session. Come back tomorrow.</p>
          <p class="encouraging mt-8">Consistency is everything. See you tomorrow!</p>
          <button class="btn btn-secondary mt-16" onclick="Daily.forceNew()">Study more anyway</button>
        </div>
        ${this.renderCalendar(dailyLog)}
      `;
      return;
    }

    this.session = this.generateSession();
    this.renderSession(el);
  },

  forceNew() {
    this.session = this.generateSession();
    const el = document.getElementById('view-daily');
    this.renderSession(el);
  },

  generateSession() {
    const progress = App.getStore('progress') || {};
    const stored   = App.getStore('flashcards') || {};

    // Find weakest topics
    const topicScores = Object.entries(DATA.topics).map(([key]) => ({
      key,
      mastery: Dashboard.topicMastery(progress[key] || null)
    })).sort((a,b) => a.mastery - b.mastery);

    const weakTopics = topicScores.slice(0,4).map(t=>t.key);

    // Pick due flashcards (prefer weak topics)
    let dueCards = DATA.flashcards.filter(c => SM2.isDue(stored[c.id] || null));
    const weakDue = dueCards.filter(c => weakTopics.includes(c.topic));
    const otherDue = dueCards.filter(c => !weakTopics.includes(c.topic));
    const cardPool = [...weakDue, ...otherDue];
    const cards = cardPool.slice(0, 5);

    // Pick quiz questions (prefer weak topics)
    let qPool = DATA.quizQuestions.filter(q => weakTopics.includes(q.topic));
    if (qPool.length < 3) qPool = [...qPool, ...DATA.quizQuestions.filter(q => !weakTopics.includes(q.topic))];
    qPool = [...qPool].sort(() => Math.random()-0.5);
    const questions = qPool.slice(0, 5);

    // Coding challenge (pick one from weak topic area)
    const challenges = CHALLENGES.filter(c => weakTopics.some(t => c.topics.includes(t)));
    const challenge = challenges.length ? challenges[Math.floor(Math.random()*challenges.length)] : CHALLENGES[Math.floor(Math.random()*CHALLENGES.length)];

    return { cards, questions, challenge, cardIdx:0, qIdx:0, phase:'cards', score:0, correct:0, start: Date.now() };
  },

  renderSession(el) {
    const s = this.session;
    el.innerHTML = `
      <h1>Today's Session</h1>
      <p class="subtitle">~15–20 minutes. Tailored to your weak spots.</p>
      <div class="card" id="daily-card">
        <div id="daily-content"></div>
      </div>
      <div class="card mt-16">
        <h2>Session Plan</h2>
        <div id="daily-tasks">
          ${this.taskItem('cards', '🃏', `${s.cards.length} flashcards`)}
          ${this.taskItem('questions', '❓', `${s.questions.length} quiz questions`)}
          ${this.taskItem('challenge', '💻', 'Coding challenge')}
        </div>
      </div>
    `;
    this.renderPhase();
  },

  taskItem(phase, icon, label) {
    return `<div class="daily-task" id="task-${phase}">
      <div class="daily-task-icon">${icon}</div>
      <div><div class="daily-task-title">${label}</div></div>
    </div>`;
  },

  renderPhase() {
    const s = this.session;
    const content = document.getElementById('daily-content');
    if (!content) return;

    if (s.phase === 'cards') {
      if (s.cardIdx >= s.cards.length) { s.phase = 'questions'; s.qIdx = 0; this.renderPhase(); return; }
      const card = s.cards[s.cardIdx];
      const topic = DATA.topics[card.topic] || { label: card.topic };
      content.innerHTML = `
        <h3>Flashcard ${s.cardIdx+1} of ${s.cards.length}</h3>
        <div class="fc-scene" id="d-scene" onclick="Daily.flipCard()" style="cursor:pointer">
          <div class="fc-card" id="d-card">
            <div class="fc-front"><div class="tag">${topic.label}</div><div class="question">${card.q}</div><div class="fc-hint">Tap to reveal</div></div>
            <div class="fc-back"><div class="tag">${topic.label}</div><div class="answer">${card.a}</div></div>
          </div>
        </div>
        <div class="fc-rating" id="d-rating" style="display:none">
          <button class="btn btn-secondary" onclick="Daily.rateCard(0)">No idea 😕</button>
          <button class="btn btn-amber"     onclick="Daily.rateCard(1)">Almost 🤔</button>
          <button class="btn btn-primary"   onclick="Daily.rateCard(2)">Got it ✓</button>
        </div>
      `;
    }

    else if (s.phase === 'questions') {
      if (s.qIdx >= s.questions.length) { s.phase = 'challenge'; this.renderPhase(); return; }
      const q = s.questions[s.qIdx];
      const topic = DATA.topics[q.topic] || { label: q.topic };
      content.innerHTML = `
        <h3>Question ${s.qIdx+1} of ${s.questions.length}</h3>
        <div class="quiz-meta"><span>${topic.label}</span><span>Score: ${s.correct}/${s.qIdx}</span></div>
        ${q.type !== 'mc' ? `<div class="quiz-code">${Quiz.escapeHtml(Quiz.extractCode(q.q))}</div>` : ''}
        <div class="quiz-question-text">${Quiz.escapeHtml(Quiz.extractQuestion(q.q, q.type))}</div>
        <div class="quiz-options" id="d-options">
          ${q.options.map((o,i)=>`<button class="quiz-option" data-idx="${i}">${Quiz.escapeHtml(o)}</button>`).join('')}
        </div>
        <div id="d-feedback" class="quiz-feedback hidden"></div>
        <button class="btn btn-secondary hidden" id="d-next" onclick="Daily.nextQuestion()">Next →</button>
      `;
      document.querySelectorAll('#d-options .quiz-option').forEach(b => {
        b.onclick = () => this.answerQuestion(parseInt(b.dataset.idx), q);
      });
    }

    else if (s.phase === 'challenge') {
      const ch = s.challenge;
      content.innerHTML = `
        <h3>Coding Challenge</h3>
        <div class="quiz-question-text">${ch.title}</div>
        <p style="line-height:1.7;margin-top:8px">${ch.description}</p>
        ${ch.hint ? `<details style="margin-top:12px"><summary style="cursor:pointer;color:var(--text-lt)">Show hint</summary><p style="margin-top:8px;background:var(--cream-dk);padding:10px;border-radius:8px">${ch.hint}</p></details>` : ''}
        <button class="btn btn-primary mt-16" onclick="Daily.completeSession()">Done! ✓</button>
      `;
    }
  },

  flipCard() {
    const card = document.getElementById('d-card');
    const rating = document.getElementById('d-rating');
    if (!card.classList.contains('flipped')) {
      card.classList.add('flipped');
      if (rating) rating.style.display = 'flex';
    }
  },

  rateCard(r) {
    const card = this.session.cards[this.session.cardIdx];
    const stored = App.getStore('flashcards') || {};
    const state = stored[card.id] || { interval:1, easeFactor:2.5, nextReview:'', reps:0 };
    stored[card.id] = SM2.update(state, r);
    App.setStore('flashcards', stored);
    this.session.cardIdx++;
    document.getElementById('task-cards').classList.toggle('daily-task-done', this.session.cardIdx >= this.session.cards.length);
    this.renderPhase();
  },

  answerQuestion(chosen, q) {
    const correct = chosen === q.correct;
    if (correct) this.session.correct++;
    this.session.score++;

    document.querySelectorAll('#d-options .quiz-option').forEach((b,i) => {
      b.classList.add('disabled');
      if (i === q.correct) b.classList.add('correct');
      else if (i === chosen) b.classList.add('wrong');
    });

    const fb = document.getElementById('d-feedback');
    fb.classList.remove('hidden');
    fb.className = `quiz-feedback ${correct ? 'correct' : 'wrong'}`;
    fb.innerHTML = (correct ? '✓ ' : '✗ ') + Quiz.escapeHtml(q.explanation);

    const next = document.getElementById('d-next');
    if (next) next.classList.remove('hidden');
  },

  nextQuestion() {
    this.session.qIdx++;
    document.getElementById('task-questions').classList.toggle('daily-task-done', this.session.qIdx >= this.session.questions.length);
    this.renderPhase();
  },

  completeSession() {
    const today = new Date().toISOString().slice(0,10);
    const mins = Math.round((Date.now() - this.session.start) / 60000);
    App.updateStore('dailyLog', log => {
      log[today] = { completed:true, questionsAnswered: this.session.score, cardsReviewed: this.session.cardIdx, minutesSpent: mins };
      return log;
    });
    document.getElementById('task-challenge').classList.add('daily-task-done');
    const content = document.getElementById('daily-content');
    if (content) content.innerHTML = `
      <div style="text-align:center;padding:32px 0">
        <div style="font-size:3rem">🎉</div>
        <h2 style="color:var(--sage-dk);margin-top:12px">Session complete!</h2>
        <p class="mt-8">Cards reviewed: ${this.session.cardIdx} | Quiz: ${this.session.correct}/${this.session.score} correct | Time: ${mins} min</p>
        <p class="encouraging mt-8">Great work. Consistency is your superpower.</p>
      </div>
    `;
  },

  renderCalendar(dailyLog) {
    const days = [];
    const today = new Date();
    for (let i = 20; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0,10);
      const isToday = i === 0;
      const done = dailyLog[key]?.completed;
      days.push(`<div class="cal-day ${done?'done':''} ${isToday?'today':''}" title="${key}">${d.getDate()}</div>`);
    }
    return `<div class="card mt-16"><h2>Study Calendar</h2><div class="calendar">${days.join('')}</div></div>`;
  }
};

// ── Coding Challenges ──
const CHALLENGES = [
  { topics:['WP1/bitpacking','C/bitwise'], title:'Pack two values into one byte', description:'Write a C function pack(int a, int b) that packs a (0-15) into bits 4-7 and b (0-15) into bits 0-3 of a single unsigned char. Write the corresponding unpack functions too.', hint:'Use (a & 0x0F) << 4 for the upper nibble, and b & 0x0F for the lower nibble.' },
  { topics:['WP2/linkedlist'], title:'Reverse a linked list', description:'Write a function that reverses a singly linked list in-place (no new nodes). The function should return the new head.', hint:'Use three pointers: prev, current, and next. Iterate and re-link.' },
  { topics:['WP1/files','WP2/binary'], title:'Count records in a binary file', description:'Given a binary file containing structs of type: struct Record { int id; char name[20]; float value; }; — write a function that opens the file and returns how many records it contains.', hint:'Seek to end, get position with ftell, divide by sizeof(struct Record).' },
  { topics:['WP4/interrupts'], title:'Design a timer interrupt for 2Hz', description:'For an Arduino Uno (16MHz clock): determine the OCR1A value needed for a 2Hz interrupt using Timer1 in CTC mode with a /1024 prescaler. Write the setup code.', hint:'Ticks per second = 16,000,000 / 1024. Divide by desired frequency and subtract 1.' },
  { topics:['WP4/sorting'], title:'Implement bubble sort', description:'Write a complete bubble sort function for an int array of size n. Add an optimization to stop early if no swaps occurred in a pass.', hint:'Use a boolean flag "swapped" — if no swaps in a full pass, the array is sorted.' },
  { topics:['WP1/pointers'], title:'Swap using pointers', description:'Write a function swap(int *a, int *b) that swaps the values of the two integers. Then call it on two variables and verify the swap worked.', hint:'Use a temp variable: int t = *a; *a = *b; *b = t;' },
  { topics:['WP3/adc'], title:'Temperature threshold alert', description:'Write Arduino code that reads from a temperature sensor on A0 (LM35: 10mV/°C, 5V ref). If temperature > 30°C, turn on LED on pin 13. Otherwise turn it off.', hint:'Temp = analogRead(A0) * (5.0/1023.0) * 100.0' },
  { topics:['WP5/elevator'], title:'Elevator state packing', description:'Pack three values into one byte: floor (0-7, bits 0-2), direction (0=down/1=up, bit 3), door (0=closed/1=open, bit 4). Write pack and unpack functions.', hint:'For floor: byte |= (floor & 0x07). For direction: byte |= ((dir & 1) << 3). For door: byte |= ((door & 1) << 4).' },
  { topics:['WP7/fibonacci'], title:'Fibonacci linked list', description:'Write a function that creates a linked list of the first n Fibonacci numbers. Each node stores one Fibonacci value. Return the head pointer.', hint:'Start with nodes for F(0)=0 and F(1)=1. Each new node value = previous two node values.' },
  { topics:['WP1/strings'], title:'String reverse in-place', description:'Write a function reverseString(char *s) that reverses a string in place without using any library functions. It should work on any null-terminated C string.', hint:'Use two pointers (left and right). Swap characters and move them toward the middle.' },
];
