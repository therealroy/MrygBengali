import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(() => {});

/** The small status message at the bottom of the screen (.site-toast). */
export function ToastProvider({ children }) {
  const [state, setState] = useState({ text: '', show: false });
  const timer = useRef();

  const toast = useCallback((text) => {
    setState({ text, show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState((s) => ({ ...s, show: false })), 2600);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div id="siteToast" className={`site-toast${state.show ? ' show' : ''}`} role="status">
        {state.text}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
