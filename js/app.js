// ── App: Router, Init, Session Timer ──

const MESSAGES = [
  "Every line of code you understand is a step forward.",
  "You don't need to know everything — just enough to pass.",
  "Progress matters more than perfection.",
  "Short sessions every day beat cramming every time.",
  "You've got this. Trust the process.",
  "Each card you review is one less thing to worry about.",
  "Embedded systems is hard. You're doing the hard thing.",
  "Review, rest, repeat — that's how memory works.",
];

const App = {
  currentView: 'dashboard',
  sessionStart: null,

  init() {
    this.initStorage();
    this.bindNav();
    this.startSession();
    this.checkResume();
    this.navigate(location.hash.replace('#','') || 'dashboard');
    this.updateStreak();
  },

  initStorage() {
    const defaults = {
      student:     { name:'', examDate:'', startDate: new Date().toISOString().slice(0,10), streak:0, lastStudyDate:'', totalStudyMinutes:0 },
      progress:    {},
      flashcards:  {},
      dailyLog:    {},
      quizHistory: [],
      sessions:    [],
      lastSession: null,
    };
    Object.entries(defaults).forEach(([k,v]) => {
      if (!localStorage.getItem(k)) localStorage.setItem(k, JSON.stringify(v));
    });
  },

  getStore(key)       { return JSON.parse(localStorage.getItem(key) || 'null'); },
  setStore(key, val)  { localStorage.setItem(key, JSON.stringify(val)); },

  updateStore(key, fn) {
    const val = this.getStore(key);
    this.setStore(key, fn(val));
  },

  bindNav() {
    document.querySelectorAll('.nav-link').forEach(a => {
      a.addEventListener('click', e => {
        e.preventDefault();
        const view = a.dataset.view;
        this.navigate(view);
      });
    });
    window.addEventListener('hashchange', () => {
      const view = location.hash.replace('#','');
      if (view) this.navigate(view);
    });
    window.addEventListener('beforeunload', () => this.endSession());
  },

  navigate(view) {
    if (!document.getElementById(`view-${view}`)) view = 'dashboard';
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(a => a.classList.remove('active'));
    document.getElementById(`view-${view}`).classList.add('active');
    const link = document.querySelector(`[data-view="${view}"]`);
    if (link) link.classList.add('active');
    this.currentView = view;
    history.replaceState(null, '', `#${view}`);
    this.saveLastSession({ view });
    this.renderView(view);
  },

  renderView(view) {
    switch(view) {
      case 'dashboard':  Dashboard.render(); break;
      case 'flashcards': Flashcards.render(); break;
      case 'quiz':       Quiz.render(); break;
      case 'daily':      Daily.render(); break;
      case 'weakness':   Weakness.render(); break;
      case 'settings':   this.renderSettings(); break;
    }
  },

  startSession() {
    this.sessionStart = Date.now();
  },

  endSession() {
    if (!this.sessionStart) return;
    const mins = Math.round((Date.now() - this.sessionStart) / 60000);
    if (mins < 1) return;
    const student = this.getStore('student');
    student.totalStudyMinutes = (student.totalStudyMinutes || 0) + mins;
    this.setStore('student', student);
    const sessions = this.getStore('sessions') || [];
    sessions.push({ start: new Date(this.sessionStart).toISOString(), end: new Date().toISOString(), type: this.currentView });
    this.setStore('sessions', sessions);
  },

  updateStreak() {
    const student = this.getStore('student');
    const today = new Date().toISOString().slice(0,10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
    if (student.lastStudyDate === today) {
      // already counted today
    } else if (student.lastStudyDate === yesterday) {
      student.streak = (student.streak || 0) + 1;
      student.lastStudyDate = today;
    } else if (student.lastStudyDate !== today) {
      student.streak = 1;
      student.lastStudyDate = today;
    }
    this.setStore('student', student);
    document.getElementById('streak-count').textContent = student.streak || 0;
  },

  saveLastSession(extra) {
    this.setStore('lastSession', { ...extra, timestamp: new Date().toISOString() });
  },

  checkResume() {
    const last = this.getStore('lastSession');
    if (!last) return;
    const elapsed = (Date.now() - new Date(last.timestamp)) / 3600000;
    if (elapsed > 24) return;
    const prompt = document.getElementById('resume-prompt');
    document.getElementById('resume-text').textContent = `Welcome back! Resume ${last.view}?`;
    prompt.classList.remove('hidden');
    document.getElementById('resume-yes').onclick = () => {
      prompt.classList.add('hidden');
      this.navigate(last.view);
    };
    document.getElementById('resume-no').onclick = () => {
      prompt.classList.add('hidden');
    };
    setTimeout(() => prompt.classList.add('hidden'), 8000);
  },

  getMessage() {
    return MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  },

  renderSettings() {
    const el = document.getElementById('view-settings');
    const student = this.getStore('student');
    el.innerHTML = `
      <h1>Settings</h1>
      <p class="subtitle">Configure your study experience.</p>
      <div class="card">
        <h2>Your Info</h2>
        <div class="settings-row"><label>Your name</label><input type="text" id="s-name" value="${student.name||''}"></div>
        <div class="settings-row"><label>Exam date</label><input type="date" id="s-date" value="${student.examDate||''}"></div>
        <div class="settings-row"><label>Total study minutes</label><span>${student.totalStudyMinutes||0} min (${Math.round((student.totalStudyMinutes||0)/60*10)/10} hrs)</span></div>
        <div class="mt-16">
          <button class="btn btn-primary" id="save-settings">Save</button>
          <button class="btn btn-secondary" style="margin-left:10px" id="reset-progress">Reset All Progress</button>
        </div>
      </div>
      <div class="card">
        <h2>Data Backup</h2>
        <p style="margin-bottom:14px">Export your progress to a file, or import from a backup.</p>
        <button class="btn btn-blue" id="export-btn">Export Progress</button>
        <label class="btn btn-secondary" style="margin-left:10px;cursor:pointer">
          Import Progress <input type="file" id="import-input" accept=".json" style="display:none">
        </label>
      </div>
    `;
    document.getElementById('save-settings').onclick = () => {
      student.name = document.getElementById('s-name').value;
      student.examDate = document.getElementById('s-date').value;
      this.setStore('student', student);
      alert('Saved!');
    };
    document.getElementById('reset-progress').onclick = () => {
      if (confirm('Reset ALL progress? This cannot be undone.')) {
        ['progress','flashcards','dailyLog','quizHistory','sessions','lastSession'].forEach(k => localStorage.removeItem(k));
        this.initStorage();
        alert('Progress reset.');
      }
    };
    document.getElementById('export-btn').onclick = () => {
      const data = {};
      ['student','progress','flashcards','dailyLog','quizHistory','sessions'].forEach(k => { data[k] = this.getStore(k); });
      const blob = new Blob([JSON.stringify(data, null, 2)], { type:'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `cwho-backup-${new Date().toISOString().slice(0,10)}.json`;
      a.click();
    };
    document.getElementById('import-input').onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const data = JSON.parse(ev.target.result);
          Object.entries(data).forEach(([k,v]) => this.setStore(k, v));
          alert('Imported! Refreshing…');
          location.reload();
        } catch { alert('Invalid backup file.'); }
      };
      reader.readAsText(file);
    };
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
