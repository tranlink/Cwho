# C-Who — DIT633 Study Tool

A single-page study companion for **DIT633 — Development of Embedded and Real-Time Systems** at the University of Gothenburg. Built with React 19 + Vite 7.

![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-7-purple)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-cyan)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Quick Start

```bash
# 1. Clone
git clone https://github.com/tranlink/Cwho.git
cd Cwho

# 2. Install
npm install

# 3. Run
npm run dev          # dev server → http://localhost:5173

# 4. Build for production
npm run build        # outputs to dist/
npm run preview      # preview the production build
```

---

## Features

| Page | Shortcut | What it does |
|------|----------|--------------|
| 📊 Dashboard | `1` | Exam-readiness score, live study timer with pause/resume, Exercise Quest (ranks & badges), weakest-topic breakdown, 7-day activity chart |
| 🃏 Flashcards | `2` | SM-2 spaced-repetition flashcards — cards are auto-scheduled by how well you know them |
| 📝 Quiz | `3` | Multi-choice quizzes per work-package with recognition, recall & application difficulty levels |
| ⏱ Daily | `4` | Guided daily study sessions with automatic topic rotation |
| 📈 Progress | `5` | Per-topic mastery charts and full quiz history |
| 📚 Resources | `6` | Curated links and reference material for DIT633 |
| 🔬 Exercises | `7` | All 34 practical exercises (WP1–WP7) with full instructions; import test results or manually toggle completion |
| ⚙️ Settings | `8` | Name, exam date, data export/import/reset |

> **Keyboard shortcuts** — press `1`–`8` anywhere (outside text fields) to jump to any page.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│  Browser (Single-Page App — no backend)                         │
│                                                                 │
│  main.jsx                                                       │
│    └─ HashRouter                                                │
│         └─ App.jsx                                              │
│              ├─ TimerContext.Provider  (live timer via context)  │
│              ├─ Sidebar               (nav + keyboard shortcuts)│
│              ├─ <Routes>              (8 page components)       │
│              └─ OllamaChat            (floating AI helper)      │
│                                                                 │
│  State: 100 % localStorage — zero server, zero database         │
│  Theme: GitHub Dark design system (CSS custom properties)       │
│  Build: Vite 7 + @vitejs/plugin-react + @tailwindcss/vite      │
└─────────────────────────────────────────────────────────────────┘
```

### Data flow

```
localStorage
  ├─ student          { name, examDate, streak, totalStudyMinutes, … }
  ├─ progress         { "WP1/io": { recognition, recall, application, lastSeen }, … }
  ├─ sm2              { cardId: { interval, easeFactor, nextReview, reps }, … }
  ├─ quizHistory      [ { date, wp, level, score, total }, … ]
  ├─ dailyLog         { "2026-03-08": { topics, completed }, … }
  ├─ sessions         [ { start, end, minutes }, … ]  (last 200)
  ├─ activeSession    { start }  (crash-recovery sentinel)
  └─ practicalResults { timestamp, exercises: [{ wp, exercise, passed, total }] }
```

All data stays in the browser. Nothing leaves `localhost` (the Ollama chat only talks to `localhost:11434`).

---

## Project Structure

```
src/
├── main.jsx              # ReactDOM entry — wraps App in HashRouter
├── App.jsx               # Routes, TimerContext provider, localStorage defaults, streak calc
├── index.css             # GitHub Dark design system (Tailwind 4 + CSS custom properties)
│
├── components/
│   ├── Sidebar.jsx       # Navigation pane — 8 items, keyboard shortcuts, mobile hamburger
│   └── OllamaChat.jsx    # Floating AI chat — DIT633-aware context, Ollama llama3.2
│
├── data/
│   ├── content.js        # Topics (28), flashcards, quiz questions (recognition/recall/application)
│   └── exercises.js      # 34 exercise definitions (WP1–WP7) with full instruction text
│
├── hooks/
│   ├── useStorage.js     # useStorage(key, default) hook, getStore/setStore/updateStore helpers
│   ├── useSM2.js         # SM-2 spaced-repetition algorithm (update, isDue, defaultCard)
│   ├── usePractical.js   # Practical results (import JSON / manual mark), wpSummary, overallPct
│   └── useStudyTimer.js  # Live timer: 1-s tick, 60-s flush, pause/resume, session recording
│
└── pages/
    ├── Dashboard.jsx     # Readiness score, live timer card, Exercise Quest, weakest topics
    ├── Flashcards.jsx    # SM-2 review with Easy / Good / Hard buttons
    ├── Quiz.jsx          # WP × difficulty quiz engine with score tracking
    ├── Daily.jsx         # Guided daily session — rotates weakest topics
    ├── Progress.jsx      # Per-topic mastery bars + quiz history timeline
    ├── Resources.jsx     # Course links and reference material
    ├── Exercises.jsx     # Browse 34 exercises, import results, manual pass toggle
    └── Settings.jsx      # Profile, export JSON, import JSON, factory reset
```

---

## Key Systems

### Study Timer (`useStudyTimer`)

- **Auto-starts** when the app opens; **pause/resume** button on Dashboard
- Ticks every second for live display; flushes accumulated minutes to `student.totalStudyMinutes` every 60 s
- Saves session record ({ start, end, minutes }) on tab close (`beforeunload`) and visibility change
- Crash-safe: `activeSession` sentinel in localStorage marks an active session
- Exposes: `sessionSeconds`, `todayMinutes`, `weekMinutes`, `allTimeMinutes`, `dailyBreakdown`, `isRunning`, `toggle()`, `pause()`, `resume()`
- Provided to the entire app via `TimerContext` (React Context)

### Spaced Repetition (`useSM2`)

- Standard SM-2 algorithm — maintains per-card `{ interval, easeFactor, nextReview, reps }`
- Cards rated Easy / Good / Hard → mapped to quality 5 / 3 / 1
- Minimum ease factor clamped at 1.3
- `isDue(card)` checks if a card is ready for review today

### Exam Readiness Score

Calculated on the Dashboard from five weighted signals:

| Signal | With practicals | Without practicals |
|--------|----------------:|-------------------:|
| Topic coverage (mastery > 50 %) | 15 % | 25 % |
| Average mastery (time-decayed) | 20 % | 30 % |
| Recent quiz accuracy (last 10) | 15 % | 25 % |
| Streak consistency (up to 14 d) | 10 % | 20 % |
| Practical test pass rate | 40 % | — |

### Exercise Quest

- 7 ranks: 🌱 Beginner → 🔧 Apprentice → ⚡ Tinkerer → 🛠️ Craftsman → 🏗️ Engineer → 🧙 Embedded Wizard → 👑 Master Coder
- SVG progress ring + per-WP progress tiles
- Achievement badges: 🎯 First Blood, ⚡ Double Digits, 🔥 Halfway Hero, 🏅 WP Conqueror, 👑 Completionist

### Practical Results Import

Two methods on the Exercises page:

1. **File import** — run `run_all_tests.sh` in the [exercises-with-tests](https://github.com/DIT633-Development-of-Embedded-and-Real-Time-Systems/exercises-with-tests) repo, then import the generated `results.json` (file picker or paste)
2. **Manual toggle** — click `○`/`✓` on any exercise card

Results feed the Exercise Quest, Dashboard readiness score, and Weakest Topics card.

---

## AI Chat Helper (Optional)

The 🤖 button (bottom-right) opens an Ollama-powered chat that knows your progress, exercise titles, and quiz accuracy.

**Setup:**

```bash
# Install Ollama — https://ollama.ai
ollama pull llama3.2
ollama serve          # runs on http://localhost:11434
```

The chat builds a context string from your `practicalResults`, `progress`, and `quizHistory` — so it can give specific advice like "you're struggling with WP4 interrupts" or "your linked-list test is still failing."

---

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| UI framework | React | 19.2 |
| Routing | React Router (HashRouter) | 7.13 |
| Build | Vite | 7.3 |
| CSS | Tailwind CSS + custom dark theme | 4.2 |
| Spaced repetition | SM-2 algorithm | — |
| AI chat | Ollama (llama3.2) | local |
| Persistence | localStorage | — |

---

## Data & Privacy

Everything lives in the browser. No analytics, no telemetry, no cookies. The Ollama chat only talks to your own machine. Use **Settings → Export** to back up your data as JSON, and **Settings → Import** to restore it.

---

## License

MIT
