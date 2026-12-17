/**
 * Tiny localStorage "database" for the mock API: sessions, users, bookmarks,
 * preferences and newsletter subscribers survive a page reload.
 * MSW handlers run in the page, so localStorage is available here.
 */
const KEY = 'mryg-mock-db';

const empty = () => ({ users: {}, sessions: {}, bookmarks: {}, subscribers: [] });

function read() {
  try { return { ...empty(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return empty(); }
}
function write(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* ignore */ }
}

const DEMO_PROFILE = { name: 'ডেমো পাঠক', email: 'demo.reader@example.com', avatar: null, isDemo: true };

/** Decodes a Google ID token payload. MOCK ONLY: the real API must verify the signature. */
function decodeJwt(token) {
  try {
    const b64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64);
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
  } catch {
    return null;
  }
}

const randomToken = () =>
  `mock.${Array.from(crypto.getRandomValues(new Uint8Array(24)), (b) => b.toString(16).padStart(2, '0')).join('')}`;

export function login(credential) {
  let profile;
  if (credential === 'demo') profile = DEMO_PROFILE;
  else {
    const p = decodeJwt(credential);
    if (!p?.email) return null;
    profile = { name: p.name || p.email, email: p.email, avatar: p.picture || null, isDemo: false };
  }
  const data = read();
  const id = `u_${profile.email}`;
  const existing = data.users[id];
  const user = {
    id,
    ...profile,
    preferences: existing?.preferences || { categories: [], theme: 'light', notifications: false },
    createdAt: existing?.createdAt || new Date().toISOString(),
  };
  const token = randomToken();
  data.users[id] = user;
  data.sessions[token] = id;
  write(data);
  return { token, expiresAt: new Date(Date.now() + 7 * 864e5).toISOString(), user };
}

export function logout(token) {
  const data = read();
  delete data.sessions[token];
  write(data);
}

export function userForToken(token) {
  if (!token) return null;
  const data = read();
  const id = data.sessions[token];
  return id ? data.users[id] || null : null;
}

export const bookmarkIds = (userId) => read().bookmarks[userId] || [];

export function addBookmark(userId, newsId) {
  const data = read();
  const list = data.bookmarks[userId] || [];
  if (!list.includes(newsId)) data.bookmarks[userId] = [newsId, ...list];
  write(data);
}

export function removeBookmark(userId, newsId) {
  const data = read();
  data.bookmarks[userId] = (data.bookmarks[userId] || []).filter((id) => id !== newsId);
  write(data);
}

export function updatePreferences(userId, preferences) {
  const data = read();
  data.users[userId] = { ...data.users[userId], preferences };
  write(data);
  return data.users[userId];
}

/** false when the address is already subscribed */
export function subscribe(email) {
  const data = read();
  const e = email.trim().toLowerCase();
  if (data.subscribers.includes(e)) return false;
  data.subscribers.push(e);
  write(data);
  return true;
}
