import { useState, useCallback } from 'react';

export function useStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  const set = useCallback((newValue) => {
    setValue(prev => {
      const val = typeof newValue === 'function' ? newValue(prev) : newValue;
      localStorage.setItem(key, JSON.stringify(val));
      return val;
    });
  }, [key]);

  return [value, set];
}

export function getStore(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); }
  catch { return null; }
}

export function setStore(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

export function updateStore(key, fn) {
  const val = getStore(key);
  setStore(key, fn(val));
}
