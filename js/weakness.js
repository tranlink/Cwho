// ── Weakness Tracker ──

const Weakness = {
  render() {
    const el = document.getElementById('view-weakness');
    const progress = App.getStore('progress') || {};

    const topicData = Object.entries(DATA.topics).map(([key, meta]) => {
      const p = progress[key] || null;
      const mastery = Dashboard.topicMastery(p);
      const total = p ? ((p.recognition?.total||0)+(p.recall?.total||0)+(p.application?.total||0)) : 0;
      const correct = p ? ((p.recognition?.correct||0)+(p.recall?.correct||0)+(p.application?.correct||0)) : 0;
      const accuracy = total > 0 ? Math.round(correct/total*100) : null;
      const dangerous = p?.dangerousGaps || 0;
      const rec = p?.recognition || {correct:0,total:0};
      const rec_pct = rec.total > 0 ? Math.round(rec.correct/rec.total*100) : null;
      const recall = p?.recall || {correct:0,total:0};
      const recall_pct = recall.total > 0 ? Math.round(recall.correct/recall.total*100) : null;
      const app = p?.application || {correct:0,total:0};
      const app_pct = app.total > 0 ? Math.round(app.correct/app.total*100) : null;
      return { key, meta, mastery, accuracy, total, dangerous, rec_pct, recall_pct, app_pct };
    }).sort((a,b) => a.mastery - b.mastery);

    const weakTopics = topicData.filter(t => t.accuracy !== null && t.accuracy < 70);
    const dangerTopics = topicData.filter(t => t.dangerous > 0);
    const notStarted = topicData.filter(t => t.total === 0);

    // Build WP-level rollups
    const wps = ['WP1','WP2','WP3','WP4','WP5','WP6','WP7','Extra'];
    const wpSummary = wps.map(wp => {
      const wpTopics = topicData.filter(t => t.meta.wp === wp);
      const attempted = wpTopics.filter(t => t.total > 0);
      const totalQ = wpTopics.reduce((s,t) => s + t.total, 0);
      const totalC = wpTopics.reduce((s,t) => {
        const p = progress[t.key];
        return s + (p ? ((p.recognition?.correct||0)+(p.recall?.correct||0)+(p.application?.correct||0)) : 0);
      }, 0);
      const pct = totalQ > 0 ? Math.round(totalC/totalQ*100) : null;
      const avgMastery = wpTopics.length ? Math.round(wpTopics.reduce((s,t)=>s+t.mastery,0)/wpTopics.length*100) : 0;
      const label = wp === 'Extra' ? 'C Concepts' : wp;
      return { wp, label, pct, avgMastery, topicCount: wpTopics.length, attempted: attempted.length, totalQ };
    }).filter(w => w.topicCount > 0);

    el.innerHTML = `
      <h1>Focus Areas</h1>
      <p class="subtitle">Based on your quiz and flashcard history. Tackle the weak spots first.</p>

      <!-- WP Progress Summary -->
      <div class="card">
        <h2>Progress by Work Package</h2>
        <p style="font-size:0.82rem;color:var(--text-lt);margin-bottom:16px">Your accuracy across all questions answered per area.</p>
        <div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px">
          ${wpSummary.map(w => {
            const pct = w.pct;
            const color = pct === null ? 'var(--cream-dk)' : pct >= 70 ? 'var(--sage)' : pct >= 50 ? 'var(--amber)' : '#e07050';
            const textColor = pct === null ? 'var(--text-lt)' : '#fff';
            const label = pct === null ? 'Not started' : `${pct}% correct`;
            const sub = pct === null ? `${w.topicCount} topics` : `${w.totalQ} questions`;
            return `<div style="background:${color};border-radius:10px;padding:16px;color:${textColor};cursor:pointer" onclick="Weakness.filterWP('${w.wp}')">
              <div style="font-size:0.75rem;opacity:0.85;margin-bottom:4px">${w.label}</div>
              <div style="font-size:1.6rem;font-weight:700">${pct !== null ? pct+'%' : '—'}</div>
              <div style="font-size:0.75rem;opacity:0.8;margin-top:2px">${sub}</div>
            </div>`;
          }).join('')}
        </div>
      </div>

      ${dangerTopics.length ? `
        <div class="card" style="border-left:4px solid var(--amber)">
          <h2>⚠️ Confident but Wrong</h2>
          <p style="margin-bottom:12px">You felt sure but got these wrong — dangerous gaps that could surprise you on exam day.</p>
          ${dangerTopics.map(t=>`
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid var(--cream-dk)">
              <span>${t.meta.label}</span>
              <span style="color:var(--amber);font-weight:600">${t.dangerous} gap${t.dangerous>1?'s':''}</span>
              <button class="btn btn-secondary" style="padding:5px 12px;font-size:0.82rem" onclick="Weakness.studyTopic('${t.key}')">Study now</button>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${weakTopics.length ? `
        <div class="card">
          <h2>Needs More Attention</h2>
          <p style="margin-bottom:12px">Topics where you're scoring below 70%:</p>
          <div id="focus-chips" style="margin-bottom:16px">
            ${weakTopics.map(t=>`<span class="focus-chip" onclick="Weakness.studyTopic('${t.key}')">${t.meta.label} (${t.accuracy}%)</span>`).join('')}
          </div>
        </div>
      ` : ''}

      <div class="card">
        <h2>All Topics — Accuracy</h2>
        <div id="topic-bars"></div>
      </div>

      <div class="card">
        <h2>Accuracy Chart</h2>
        <canvas id="weakness-chart" height="120"></canvas>
      </div>

      ${notStarted.length ? `
        <div class="card">
          <h2>Not Started Yet</h2>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${notStarted.map(t=>`<span class="focus-chip" onclick="Weakness.studyTopic('${t.key}')">${t.meta.label}</span>`).join('')}
          </div>
        </div>
      ` : ''}
    `;

    this.renderBars(topicData);
    this.renderChart(topicData);
  },

  renderBars(topicData) {
    const container = document.getElementById('topic-bars');
    if (!container) return;
    container.innerHTML = topicData.map(t => {
      const pct = t.accuracy ?? 0;
      const cls = t.accuracy === null ? 'weak' : pct < 50 ? 'danger' : pct < 70 ? 'weak' : '';
      const label = t.accuracy === null ? 'No data' : `${pct}%`;
      const layerHtml = (t.rec_pct !== null || t.recall_pct !== null || t.app_pct !== null) ? `
        <div style="display:flex;gap:10px;font-size:0.72rem;color:var(--text-lt);margin-top:4px">
          <span>Recognition: ${t.rec_pct !== null ? t.rec_pct+'%' : '—'}</span>
          <span>Recall: ${t.recall_pct !== null ? t.recall_pct+'%' : '—'}</span>
          <span>Application: ${t.app_pct !== null ? t.app_pct+'%' : '—'}</span>
        </div>` : '';
      return `
        <div class="topic-bar-wrap">
          <div class="topic-bar-label">
            <span>${t.meta.label}</span>
            <span style="color:var(--text-lt)">${label} ${t.dangerous > 0 ? '⚠️' : ''}</span>
          </div>
          <div class="topic-bar-track">
            <div class="topic-bar-fill ${cls}" style="width:${pct}%"></div>
          </div>
          ${layerHtml}
        </div>
      `;
    }).join('');
  },

  filterWP(wp) {
    // Scroll to the bars section and highlight just this WP
    const container = document.getElementById('topic-bars');
    if (!container) return;
    container.querySelectorAll('.topic-bar-wrap').forEach(el => {
      el.style.opacity = '0.3';
    });
    // Re-render filtered
    const progress = App.getStore('progress') || {};
    const topicData = Object.entries(DATA.topics)
      .filter(([,meta]) => meta.wp === wp)
      .map(([key, meta]) => {
        const p = progress[key] || null;
        const mastery = Dashboard.topicMastery(p);
        const total = p ? ((p.recognition?.total||0)+(p.recall?.total||0)+(p.application?.total||0)) : 0;
        const correct = p ? ((p.recognition?.correct||0)+(p.recall?.correct||0)+(p.application?.correct||0)) : 0;
        const accuracy = total > 0 ? Math.round(correct/total*100) : null;
        const dangerous = p?.dangerousGaps || 0;
        const rec = p?.recognition || {correct:0,total:0};
        const rec_pct = rec.total > 0 ? Math.round(rec.correct/rec.total*100) : null;
        const recall = p?.recall || {correct:0,total:0};
        const recall_pct = recall.total > 0 ? Math.round(recall.correct/recall.total*100) : null;
        const app = p?.application || {correct:0,total:0};
        const app_pct = app.total > 0 ? Math.round(app.correct/app.total*100) : null;
        return { key, meta, mastery, accuracy, total, dangerous, rec_pct, recall_pct, app_pct };
      });
    // Scroll topic bars into view and re-render filtered
    const barsCard = container.closest('.card');
    if (barsCard) { barsCard.scrollIntoView({behavior:'smooth'}); barsCard.style.border = '2px solid var(--sage)'; setTimeout(()=>barsCard.style.border='',2000); }
    this.renderBars(topicData);
  },

  renderChart(topicData) {
    const canvas = document.getElementById('weakness-chart');
    if (!canvas || typeof Chart === 'undefined') return;
    const withData = topicData.filter(t => t.accuracy !== null).slice(0,12);
    if (withData.length === 0) {
      canvas.parentElement.innerHTML += '<p style="color:var(--text-lt)">Answer some quiz questions to see your accuracy chart.</p>';
      canvas.remove();
      return;
    }
    new Chart(canvas, {
      type: 'bar',
      data: {
        labels: withData.map(t => t.meta.label.replace(/^WP\d: /,'')),
        datasets: [{
          label: 'Accuracy %',
          data: withData.map(t => t.accuracy),
          backgroundColor: withData.map(t => t.accuracy >= 70 ? 'rgba(143,188,143,0.7)' : t.accuracy >= 50 ? 'rgba(244,164,96,0.7)' : 'rgba(224,112,80,0.7)'),
          borderRadius: 6,
        }]
      },
      options: {
        plugins: { legend: { display: false } },
        scales: {
          y: { min:0, max:100, ticks:{ callback: v=>v+'%' } },
          x: { ticks: { font:{ size:10 } } }
        }
      }
    });
  },

  studyTopic(topicKey) {
    // Navigate to flashcards filtered to this topic
    App.navigate('flashcards');
    setTimeout(() => {
      const sel = document.getElementById('fc-topic');
      if (sel) { sel.value = topicKey; Flashcards.filterTopic = topicKey; Flashcards.loadCards(); }
    }, 100);
  }
};
