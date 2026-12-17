import { useCallback, useState } from 'react';

/** useState that is remembered in localStorage (fails silently when storage is blocked). */
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw == null ? initial : JSON.parse(raw);
    } catch {
      return initial;
    }
  });
  const set = useCallback(
    (next) => {
      setValue((prev) => {
        const v = typeof next === 'function' ? next(prev) : next;
        try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* ignore */ }
        return v;
      });
    },
    [key],
  );
  return [value, set];
}
