import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Modal } from '../lib/bootstrap';
import { endpoints } from '../api/endpoints';
import { getToken, setToken } from '../api/client';
import { qk } from '../hooks/queries';
import { useToast } from './ToastContext';
import { tNow } from '../i18n/translate';

const AuthContext = createContext(null);

const firstName = (user) => (user?.name || '').split(' ')[0];

/**
 * Signed-in reader. Flow:
 *   Google (or demo) credential → POST /auth/google → { token, user }
 *   token is kept in localStorage and sent as "Authorization: Bearer …"
 *   on reload: GET /auth/me restores the user.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState(() => (getToken() ? 'loading' : 'anonymous'));
  const [loggingIn, setLoggingIn] = useState(false);
  const queryClient = useQueryClient();
  const toast = useToast();

  // Restore the session
  useEffect(() => {
    if (!getToken()) return;
    let cancelled = false;
    endpoints
      .me()
      .then((u) => { if (!cancelled) { setUser(u); setStatus('authenticated'); } })
      .catch(() => { if (!cancelled) { setToken(null); setStatus('anonymous'); } });
    return () => { cancelled = true; };
  }, []);

  // Any 401 from the API (expired token) signs the reader out
  useEffect(() => {
    const onUnauthorized = () => {
      setUser(null);
      setStatus('anonymous');
      queryClient.removeQueries({ queryKey: qk.bookmarks });
    };
    window.addEventListener('mryg:unauthorized', onUnauthorized);
    return () => window.removeEventListener('mryg:unauthorized', onUnauthorized);
  }, [queryClient]);

  const openLogin = useCallback(() => {
    const el = document.getElementById('loginModal');
    if (el) Modal.getOrCreateInstance(el).show();
  }, []);

  const closeLogin = useCallback(() => {
    const el = document.getElementById('loginModal');
    if (el) Modal.getOrCreateInstance(el).hide();
  }, []);

  const loginWithGoogle = useCallback(
    async (credential) => {
      setLoggingIn(true);
      try {
        const { token, user: u } = await endpoints.googleLogin(credential);
        setToken(token);
        setUser(u);
        setStatus('authenticated');
        closeLogin();
        toast(tNow('auth.welcome', { name: firstName(u) }));
        return u;
      } catch (err) {
        toast(err.message || tNow('auth.failed'));
        throw err;
      } finally {
        setLoggingIn(false);
      }
    },
    [closeLogin, toast],
  );

  const logout = useCallback(async () => {
    try { await endpoints.logout(); } catch { /* signing out locally is enough */ }
    if (window.google?.accounts?.id) window.google.accounts.id.disableAutoSelect();
    setToken(null);
    setUser(null);
    setStatus('anonymous');
    queryClient.removeQueries({ queryKey: qk.bookmarks });
    toast(tNow('auth.loggedOut'));
  }, [queryClient, toast]);

  const updatePreferences = useCallback(async (preferences) => {
    const u = await endpoints.updatePreferences(preferences);
    setUser(u);
    return u;
  }, []);

  const value = useMemo(
    () => ({
      user,
      status,
      isAuthenticated: status === 'authenticated',
      loggingIn,
      openLogin,
      closeLogin,
      loginWithGoogle,
      logout,
      updatePreferences,
    }),
    [user, status, loggingIn, openLogin, closeLogin, loginWithGoogle, logout, updatePreferences],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
