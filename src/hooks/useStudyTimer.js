import { useState, useEffect, useRef, useCallback } from 'react';

const STUDENT_KEY = 'student';
const SESSIONS_KEY = 'sessions';
const ACTIVE_SESSION_KEY = 'activeSession'; // { start: ISO }

function getStudent() {
  try { return JSON.parse(localStorage.getItem(STUDENT_KEY) || '{}'); } catch { return {}; }
}

function getSessions() {
  try { return JSON.parse(localStorage.getItem(SESSIONS_KEY) || '[]'); } catch { return []; }
}

/**
 * Live study-timer hook.
 * - Ticks every second for UI display
 * - Persists accumulated minutes every 60 s so nothing is lost on crash
 * - Saves final session on unmount & beforeunload
 * - Provides: sessionSeconds, todayMinutes, weekMinutes, allTimeMinutes, sessions[]
 */
export function useStudyTimer() {
  const startRef = useRef(Date.now());
  const lastSaveRef = useRef(Date.now());
  const [tick, setTick] = useState(0); // forces re-render every second
  const [isRunning, setIsRunning] = useState(true);
  const pausedSecondsRef = useRef(0); // total seconds accumulated before last pause
  const pauseTimeRef = useRef(null);  // timestamp when paused (null = running)
  const tickerRef = useRef(null);
  const flusherRef = useRef(null);

  // ─── persist a completed chunk of minutes ───
  const flushMinutes = useCallback(() => {
    if (pauseTimeRef.current) return; // don't flush while paused
    const now = Date.now();
    const elapsed = Math.floor((now - lastSaveRef.current) / 60000);
    if (elapsed < 1) return;
    const student = getStudent();
    student.totalStudyMinutes = (student.totalStudyMinutes || 0) + elapsed;
    localStorage.setItem(STUDENT_KEY, JSON.stringify(student));
    lastSaveRef.current += elapsed * 60000; // advance by exact minutes flushed
  }, []);

  // ─── save final session record ───
  const endSession = useCallback(() => {
    flushMinutes();
    // Total active time = wall time minus all paused time
    const realElapsed = Date.now() - startRef.current;
    const pausedMs = pauseTimeRef.current
      ? (pausedSecondsRef.current * 1000) + (Date.now() - pauseTimeRef.current)
      : pausedSecondsRef.current * 1000;
    const finalMins = Math.round((realElapsed - pausedMs) / 60000);
    if (finalMins >= 1) {
      const sessions = getSessions();
      sessions.push({
        start: new Date(startRef.current).toISOString(),
        end: new Date().toISOString(),
        minutes: finalMins,
      });
      if (sessions.length > 200) sessions.splice(0, sessions.length - 200);
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
    }
    localStorage.removeItem(ACTIVE_SESSION_KEY);
  }, [flushMinutes]);

  // ─── pause / resume ───
  const pause = useCallback(() => {
    if (pauseTimeRef.current) return; // already paused
    flushMinutes();
    pauseTimeRef.current = Date.now();
    setIsRunning(false);
    if (tickerRef.current) clearInterval(tickerRef.current);
    if (flusherRef.current) clearInterval(flusherRef.current);
    tickerRef.current = null;
    flusherRef.current = null;
  }, [flushMinutes]);

  const resume = useCallback(() => {
    if (!pauseTimeRef.current) return; // already running
    // Accumulate paused duration
    pausedSecondsRef.current += Math.floor((Date.now() - pauseTimeRef.current) / 1000);
    pauseTimeRef.current = null;
    lastSaveRef.current = Date.now(); // reset flush anchor
    setIsRunning(true);
    tickerRef.current = setInterval(() => setTick(t => t + 1), 1000);
    flusherRef.current = setInterval(flushMinutes, 60000);
  }, [flushMinutes]);

  const toggle = useCallback(() => {
    if (pauseTimeRef.current) resume(); else pause();
  }, [pause, resume]);

  useEffect(() => {
    // Mark session active (for crash recovery)
    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify({ start: new Date(startRef.current).toISOString() }));

    // Tick every second
    tickerRef.current = setInterval(() => setTick(t => t + 1), 1000);

    // Flush every 60 seconds
    flusherRef.current = setInterval(flushMinutes, 60000);

    // Save on tab close
    const beforeUnload = () => endSession();
    window.addEventListener('beforeunload', beforeUnload);

    // Save on visibility change (mobile tab switch)
    const visChange = () => { if (document.hidden) flushMinutes(); };
    document.addEventListener('visibilitychange', visChange);

    return () => {
      if (tickerRef.current) clearInterval(tickerRef.current);
      if (flusherRef.current) clearInterval(flusherRef.current);
      window.removeEventListener('beforeunload', beforeUnload);
      document.removeEventListener('visibilitychange', visChange);
      endSession();
    };
  }, [flushMinutes, endSession]);

  // ─── derived values ───
  // Active seconds = wall time - paused time
  const now_ts = Date.now();
  const pausedMs = pauseTimeRef.current
    ? (pausedSecondsRef.current * 1000) + (now_ts - pauseTimeRef.current)
    : pausedSecondsRef.current * 1000;
  const sessionSeconds = Math.max(0, Math.floor((now_ts - startRef.current - pausedMs) / 1000));

  const student = getStudent();
  const allTimeMinutes = (student.totalStudyMinutes || 0) + Math.floor(sessionSeconds / 60);

  const sessions = getSessions();
  const now = new Date();
  const todayStr = now.toISOString().slice(0, 10);
  const weekAgo = new Date(now - 7 * 86400000);

  // Today's minutes = stored sessions today + current live session
  const todayMinutes = sessions
    .filter(s => s.start && s.start.slice(0, 10) === todayStr)
    .reduce((sum, s) => sum + (s.minutes || 0), 0)
    + Math.floor(sessionSeconds / 60);

  // This week's minutes
  const weekMinutes = sessions
    .filter(s => s.start && new Date(s.start) >= weekAgo)
    .reduce((sum, s) => sum + (s.minutes || 0), 0)
    + Math.floor(sessionSeconds / 60);

  // Daily breakdown for last 7 days
  const dailyBreakdown = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now - i * 86400000);
    const dStr = d.toISOString().slice(0, 10);
    const dayLabel = d.toLocaleDateString('en', { weekday: 'short' });
    let mins = sessions
      .filter(s => s.start && s.start.slice(0, 10) === dStr)
      .reduce((sum, s) => sum + (s.minutes || 0), 0);
    if (dStr === todayStr) mins += Math.floor(sessionSeconds / 60);
    dailyBreakdown.push({ date: dStr, label: dayLabel, minutes: mins });
  }

  return {
    sessionSeconds,
    todayMinutes,
    weekMinutes,
    allTimeMinutes,
    dailyBreakdown,
    sessions,
    isRunning,
    toggle,
    pause,
    resume,
    _tick: tick, // consumed to keep renders going
  };
}

/** Format seconds as H:MM:SS or M:SS */
export function formatTime(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}
