import { Routes, Route, Navigate } from 'react-router-dom';
import { createContext, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Flashcards from './pages/Flashcards';
import Quiz from './pages/Quiz';
import Progress from './pages/Progress';
import Daily from './pages/Daily';
import Settings from './pages/Settings';
import Resources from './pages/Resources';
import Exercises from './pages/Exercises';
import { useStudyTimer } from './hooks/useStudyTimer';

export const TimerContext = createContext(null);

export default function App() {
  const timer = useStudyTimer();

  useEffect(() => {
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

    const student = JSON.parse(localStorage.getItem('student') || '{}');
    const today = new Date().toISOString().slice(0,10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
    if (student.lastStudyDate === today) { /* already counted */ }
    else if (student.lastStudyDate === yesterday) {
      student.streak = (student.streak || 0) + 1;
      student.lastStudyDate = today;
    } else {
      student.streak = 1;
      student.lastStudyDate = today;
    }
    localStorage.setItem('student', JSON.stringify(student));
  }, []);

  return (
    <TimerContext.Provider value={timer}>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/flashcards" element={<Flashcards />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/daily" element={<Daily />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/exercises" element={<Exercises />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </TimerContext.Provider>
  );
}
