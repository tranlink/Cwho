// ── Dashboard ──

const Dashboard = {
  render() {
    const el = document.getElementById('view-dashboard');
    const student = App.getStore('student');
    const progress = App.getStore('progress') || {};
    const dailyLog = App.getStore('dailyLog') || {};

    const readiness = this.calcReadiness(progress, dailyLog, student);
    const countdown = this.calcCountdown(student.examDate);
    const hours = Math.round((student.totalStudyMinutes || 0) / 60 * 10) / 10;
    const topics = Object.keys(DATA.topics);

    el.innerHTML = `
      <h1>Welcome${student.name ? ', ' + student.name : ''} 👋</h1>
      <p class="subtitle">${App.getMessage()}</p>

      <div class="card-grid">
        <!-- Readiness Meter -->
        <div class="card">
          <h3>Readiness</h3>
          <div class="gauge-wrap">
            <div class="gauge-circle" style="--pct:${readiness}%">
              <div class="gauge-inner">
                <div class="gauge-pct">${readiness}%</div>
                <div class="gauge-label">prepared</div>
              </div>
            </div>
            <div class="gauge-msg">${this.readinessMsg(readiness)}</div>
          </div>
        </div>

        <!-- Countdown -->
        <div class="card">
          <h3>Exam Countdown</h3>
          ${countdown !== null
            ? `<div class="countdown">${countdown}</div>
               <div class="countdown-label">${countdown === 1 ? 'day' : 'days'} ${countdown > 0 ? 'until your exam' : 'has passed'}</div>
               <div class="encouraging mt-8">${countdown > 14 ? 'Plenty of time — keep the momentum.' : countdown > 7 ? 'Getting close. Stay focused.' : countdown > 0 ? 'Final stretch — review your weak spots.' : 'Exam day!'}</div>`
            : `<p>Set your exam date in <a href="#settings" onclick="App.navigate('settings')">Settings</a>.</p>`
          }
        </div>

        <!-- Study Hours -->
        <div class="card">
          <h3>Time Invested</h3>
          <div class="countdown">${hours}</div>
          <div class="countdown-label">hours studied</div>
          <div class="encouraging mt-8">${hours > 10 ? `${hours} hours — that's solid!` : hours > 3 ? 'Building momentum.' : 'Every session counts.'}</div>
        </div>

        <!-- Today's Assignment -->
        <div class="card">
          <h3>Today's Session</h3>
          ${dailyLog[new Date().toISOString().slice(0,10)]?.completed
            ? `<p style="color:var(--sage-dk);font-weight:600">✓ Completed today!</p><p class="mt-8">Come back tomorrow for your next session.</p>`
            : `<p>A 15–20 min micro-session tailored to your weak spots.</p>
               <button class="btn btn-primary mt-16" onclick="App.navigate('daily')">Start Today's Session</button>`
          }
        </div>
      </div>

      <!-- Topic Heatmap -->
      <div class="card">
        <h2>Topic Overview</h2>
        <p style="font-size:0.82rem;color:var(--text-lt);margin-bottom:12px">
          <span style="background:var(--sage);border-radius:4px;padding:2px 8px;color:#fff;margin-right:8px">Strong</span>
          <span style="background:var(--amber-lt);border-radius:4px;padding:2px 8px;color:var(--text);margin-right:8px">Needs work</span>
          <span style="background:var(--cream-dk);border-radius:4px;padding:2px 8px;color:var(--text-lt)">Not started</span>
        </p>
        <div class="heatmap" id="heatmap"></div>
      </div>

      <!-- Recent activity -->
      <div class="card">
        <h2>Recent Quiz Accuracy</h2>
        <canvas id="accuracy-chart" height="80"></canvas>
      </div>
    `;

    this.renderHeatmap(progress);
    this.renderAccuracyChart();
  },

  calcReadiness(progress, dailyLog, student) {
    const topics = Object.keys(DATA.topics);
    if (topics.length === 0) return 0;

    // topic_coverage: % of topics with mastery > 50%
    let covered = 0;
    let totalMastery = 0;
    topics.forEach(t => {
      const p = progress[t];
      if (!p) return;
      const m = this.topicMastery(p);
      if (m > 0.5) covered++;
      totalMastery += m;
    });
    const topic_coverage = covered / topics.length;
    const avg_mastery    = totalMastery / topics.length;

    // recent_accuracy: last 50 quiz answers
    const history = App.getStore('quizHistory') || [];
    let recentCorrect = 0, recentTotal = 0;
    history.slice(-10).forEach(h => {
      recentCorrect += h.score || 0;
      recentTotal   += h.total || 0;
    });
    const recent_accuracy = recentTotal > 0 ? recentCorrect / recentTotal : 0;

    // consistency: streak / 14 capped at 1
    const consistency = Math.min(1, (student.streak || 0) / 14);

    const r = topic_coverage*0.25 + avg_mastery*0.30 + recent_accuracy*0.25 + consistency*0.20;
    return Math.round(r * 100);
  },

  topicMastery(p) {
    if (!p) return 0;
    const r = p.recognition?.total > 0 ? p.recognition.correct / p.recognition.total : 0;
    const re = p.recall?.total     > 0 ? p.recall.correct     / p.recall.total      : 0;
    const a  = p.application?.total > 0 ? p.application.correct / p.application.total : 0;
    const mastery = r*0.2 + re*0.35 + a*0.45;
    const days = p.lastSeen ? Math.max(0, (Date.now() - new Date(p.lastSeen)) / 86400000) : 0;
    const decay = Math.max(0.5, 1 - days*0.03);
    return mastery * decay;
  },

  readinessMsg(pct) {
    if (pct >= 80) return 'You\'re well prepared. Trust your knowledge.';
    if (pct >= 60) return 'Most students who reach this level pass comfortably.';
    if (pct >= 40) return 'Good progress! Keep reviewing weak topics.';
    if (pct >= 20) return 'Building foundations. Flashcards every day will help.';
    return 'Just getting started. Every session moves the needle.';
  },

  calcCountdown(examDate) {
    if (!examDate) return null;
    const diff = Math.round((new Date(examDate) - new Date()) / 86400000);
    return diff;
  },

  renderHeatmap(progress) {
    const container = document.getElementById('heatmap');
    if (!container) return;
    const wps = ['WP1','WP2','WP3','WP4','WP5','WP6','WP7'];
    container.innerHTML = wps.map(wp => {
      const wpTopics = Object.entries(DATA.topics).filter(([,v]) => v.wp === wp);
      const masteries = wpTopics.map(([k]) => this.topicMastery(progress[k] || null));
      const avg = masteries.length ? masteries.reduce((a,b)=>a+b,0)/masteries.length : 0;
      const cls = avg > 0.6 ? 'strong' : avg > 0.2 ? 'partial' : 'weak';
      return `<div class="heatmap-tile ${cls}" onclick="App.navigate('flashcards')" title="${Math.round(avg*100)}% mastery">${wp}<br><small>${Math.round(avg*100)}%</small></div>`;
    }).join('');
  },

  renderAccuracyChart() {
    const canvas = document.getElementById('accuracy-chart');
    if (!canvas) return;
    const history = (App.getStore('quizHistory') || []).slice(-7);
    if (history.length === 0) {
      canvas.parentElement.innerHTML += '<p style="color:var(--text-lt);font-size:0.9rem">Complete some quizzes to see your accuracy trend.</p>';
      canvas.remove();
      return;
    }
    const labels = history.map(h => h.date?.slice(5) || '');
    const data   = history.map(h => h.total > 0 ? Math.round(h.score/h.total*100) : 0);
    if (typeof Chart === 'undefined') return;
    new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [{ label:'Accuracy %', data, borderColor:'#8fbc8f', backgroundColor:'rgba(143,188,143,0.15)', tension:0.4, fill:true, pointBackgroundColor:'#5a9a5a' }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: { y: { min:0, max:100, ticks:{ callback: v => v+'%' } } }
      }
    });
  }
};
