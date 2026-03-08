import { useState, useCallback } from 'react';
import { setStore, getStore } from './useStorage';

/**
 * Hook to manage practical exercise results from the exercises-with-tests repo.
 * Results can be imported from the JSON produced by run_all_tests.sh,
 * or entered manually exercise-by-exercise.
 */
const STORAGE_KEY = 'practicalResults';

/* shape: { timestamp, exercises: [{ wp, exercise, path, passed, failed, total }] } */

export function getPracticalResults() {
  return getStore(STORAGE_KEY) || { timestamp: null, exercises: [] };
}

export function usePracticalResults() {
  const [data, setData] = useState(getPracticalResults);

  const importJSON = useCallback((jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed.exercises || !Array.isArray(parsed.exercises)) throw new Error('Bad format');
      setStore(STORAGE_KEY, parsed);
      setData(parsed);
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }, []);

  const markExercise = useCallback((wp, exercise, passed, total) => {
    const prev = getPracticalResults();
    const idx = prev.exercises.findIndex(e => e.wp === wp && e.exercise === exercise);
    const entry = { wp, exercise, path: `${wp}/${exercise}`, passed, failed: total - passed, total };
    if (idx >= 0) prev.exercises[idx] = entry;
    else prev.exercises.push(entry);
    prev.timestamp = new Date().toISOString();
    setStore(STORAGE_KEY, prev);
    setData({ ...prev });
  }, []);

  /** Per-WP summary:  { WP1: { passed, total, pct }, ... } */
  const wpSummary = data.exercises.reduce((acc, e) => {
    if (!acc[e.wp]) acc[e.wp] = { passed: 0, total: 0 };
    acc[e.wp].passed += e.passed;
    acc[e.wp].total  += e.total;
    acc[e.wp].pct = acc[e.wp].total > 0
      ? Math.round(acc[e.wp].passed / acc[e.wp].total * 100) : 0;
    return acc;
  }, {});

  const overallPct = data.exercises.length > 0
    ? Math.round(data.exercises.reduce((s, e) => s + e.passed, 0) /
                 data.exercises.reduce((s, e) => s + e.total, 0) * 100)
    : 0;

  return { data, importJSON, markExercise, wpSummary, overallPct };
}
