import { useSyncExternalStore } from 'react';

/**
 * One shared clock for the whole app (ticks every 10 s): the top-bar clock,
 * every "১০ মিনিট আগে" label and the on-air show all re-render from it,
 * without one timer per component.
 */
const TICK = 10 * 1000;
const listeners = new Set();
let now = Date.now();
let timer = null;

function subscribe(listener) {
  listeners.add(listener);
  if (!timer) {
    now = Date.now();
    timer = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, TICK);
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      clearInterval(timer);
      timer = null;
    }
  };
}

const getSnapshot = () => now;

/** Current time in ms, refreshed every 10 seconds. */
export const useNow = () => useSyncExternalStore(subscribe, getSnapshot);
