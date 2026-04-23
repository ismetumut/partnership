// Zustand-lite store built on React hooks + localStorage
// Single source of truth for the entire app.

const STORAGE_KEY = 'finrota_ph_v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === window.SEED_DATA.version) return parsed;
    }
  } catch (e) { console.warn('load failed', e); }
  // Deep clone seed
  return JSON.parse(JSON.stringify(window.SEED_DATA));
}

function saveState(s) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch (e) {}
}

// Listener/subscriber pattern
const listeners = new Set();
let state = loadState();

function setState(updater) {
  state = typeof updater === 'function' ? updater(state) : { ...state, ...updater };
  saveState(state);
  listeners.forEach(l => l());
}

function getState() { return state; }

function useStore(selector) {
  const sel = selector || (s => s);
  const [, force] = React.useReducer(x => x + 1, 0);
  React.useEffect(() => {
    const l = () => force();
    listeners.add(l);
    return () => listeners.delete(l);
  }, []);
  return sel(state);
}

// ---------- Session / auth ----------
const SESSION_KEY = 'finrota_ph_session_v1';
const PREFS_KEY = 'finrota_ph_prefs_v1';

function loadSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; }
}
function saveSession(s) {
  if (s) localStorage.setItem(SESSION_KEY, JSON.stringify(s));
  else localStorage.removeItem(SESSION_KEY);
}

function loadPrefs() {
  try { return JSON.parse(localStorage.getItem(PREFS_KEY) || '{}'); } catch { return {}; }
}
function savePrefs(p) { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); }

// ---------- Actions ----------
const actions = {
  // Auth
  login(email, password) {
    const user = state.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, error: 'invalid' };
    saveSession({ userId: user.id });
    sessionListeners.forEach(l => l());
    return { ok: true, user };
  },
  loginAs(userId) {
    const user = state.users.find(u => u.id === userId);
    if (!user) return;
    saveSession({ userId });
    sessionListeners.forEach(l => l());
  },
  logout() {
    saveSession(null);
    sessionListeners.forEach(l => l());
  },
  currentUser() {
    const s = loadSession();
    if (!s) return null;
    return state.users.find(u => u.id === s.userId) || null;
  },

  // Opportunities
  addOpportunity(opp) {
    const id = 'opp-' + Date.now();
    const o = { id, stage: 'lead', createdAt: new Date().toISOString().slice(0,10), updatedAt: new Date().toISOString().slice(0,10), activities: [], ...opp };
    setState(s => ({ ...s, opportunities: [o, ...s.opportunities] }));
    return o;
  },
  updateOpportunity(id, patch) {
    setState(s => ({
      ...s,
      opportunities: s.opportunities.map(o => o.id === id ? { ...o, ...patch, updatedAt: new Date().toISOString().slice(0,10) } : o)
    }));
  },
  moveStage(id, newStage, byUserId) {
    setState(s => ({
      ...s,
      opportunities: s.opportunities.map(o => {
        if (o.id !== id) return o;
        const act = { type: 'stage', by: byUserId, at: new Date().toISOString().slice(0,10), text: `${o.stage} → ${newStage}` };
        return { ...o, stage: newStage, updatedAt: new Date().toISOString().slice(0,10), activities: [act, ...(o.activities||[])] };
      })
    }));
  },
  addActivity(oppId, activity) {
    setState(s => ({
      ...s,
      opportunities: s.opportunities.map(o => o.id === oppId
        ? { ...o, updatedAt: new Date().toISOString().slice(0,10), activities: [{ ...activity, at: new Date().toISOString().slice(0,10) }, ...(o.activities||[])] }
        : o)
    }));
  },

  // Messages
  sendMessage(threadId, fromUserId, text) {
    const now = new Date().toISOString();
    setState(s => ({
      ...s,
      messageThreads: s.messageThreads.map(t => t.id === threadId
        ? { ...t, lastAt: now, messages: [...t.messages, { id: 'msg-'+Date.now(), from: fromUserId, at: now, text }] }
        : t)
    }));
  },
  createThread({ partnerId, participants, subject, fromUserId, text }) {
    const id = 'th-' + Date.now();
    const now = new Date().toISOString();
    const thread = {
      id, partnerId, subject, participants, lastAt: now,
      messages: [{ id: 'msg-'+Date.now(), from: fromUserId, at: now, text }]
    };
    setState(s => ({ ...s, messageThreads: [thread, ...s.messageThreads] }));
    return thread;
  },

  // Tickets
  createTicket(t) {
    const id = 'tk-' + Date.now();
    const ticket = { id, status: 'open', createdAt: new Date().toISOString().slice(0,10), ...t };
    setState(s => ({ ...s, tickets: [ticket, ...s.tickets] }));
    return ticket;
  },
  updateTicket(id, patch) {
    setState(s => ({ ...s, tickets: s.tickets.map(t => t.id === id ? { ...t, ...patch } : t) }));
  },

  // Commissions
  updateCommission(id, patch) {
    setState(s => ({ ...s, commissions: s.commissions.map(c => c.id === id ? { ...c, ...patch } : c) }));
  },
  addCommission(c) {
    const id = 'com-' + Date.now();
    setState(s => ({ ...s, commissions: [{ id, status: 'pending', ...c }, ...s.commissions] }));
  },

  // Announcements
  addAnnouncement(a) {
    const id = 'a-' + Date.now();
    setState(s => ({ ...s, announcements: [{ id, publishedAt: new Date().toISOString().slice(0,10), ...a }, ...s.announcements] }));
  },

  // Trainings
  addTraining(t) {
    const id = 't-' + Date.now();
    setState(s => ({ ...s, trainings: [{ id, ...t }, ...s.trainings] }));
  },
  markTrainingComplete(userId, trainingId) {
    setState(s => {
      const existing = s.certifications.find(c => c.userId === userId && c.trainingId === trainingId);
      const now = new Date().toISOString().slice(0,10);
      if (existing) {
        return { ...s, certifications: s.certifications.map(c => c === existing ? { ...c, status: 'completed', completedAt: now, score: 95 } : c) };
      }
      return { ...s, certifications: [...s.certifications, { userId, trainingId, status: 'completed', completedAt: now, score: 95 }] };
    });
  },

  // Partners
  updatePartner(id, patch) {
    setState(s => ({ ...s, partners: s.partners.map(p => p.id === id ? { ...p, ...patch } : p) }));
  },
  addPartner(p) {
    const id = 'p-' + Date.now();
    setState(s => ({ ...s, partners: [{ id, joinedAt: new Date().toISOString().slice(0,10), ...p }, ...s.partners] }));
  },

  // Customers
  addCustomer(c) {
    const id = 'c-' + Date.now();
    setState(s => ({ ...s, customers: [{ id, signedAt: new Date().toISOString().slice(0,10), status: 'active', ...c }, ...s.customers] }));
  },

  // Reset
  resetAll() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(SESSION_KEY);
    state = loadState();
    listeners.forEach(l => l());
    sessionListeners.forEach(l => l());
  }
};

const sessionListeners = new Set();
function useSession() {
  const [, force] = React.useReducer(x => x + 1, 0);
  React.useEffect(() => {
    const l = () => force();
    sessionListeners.add(l);
    return () => sessionListeners.delete(l);
  }, []);
  const s = loadSession();
  if (!s) return { user: null };
  const user = state.users.find(u => u.id === s.userId);
  return { user };
}

// Prefs (theme, language)
const prefsListeners = new Set();
let prefs = loadPrefs();
if (!prefs.lang) prefs.lang = 'tr';
if (!prefs.theme) prefs.theme = 'light';

function usePrefs() {
  const [, force] = React.useReducer(x => x + 1, 0);
  React.useEffect(() => {
    const l = () => force();
    prefsListeners.add(l);
    return () => prefsListeners.delete(l);
  }, []);
  return prefs;
}

function setPrefs(patch) {
  prefs = { ...prefs, ...patch };
  savePrefs(prefs);
  prefsListeners.forEach(l => l());
}

Object.assign(window, { useStore, getState, setState, actions, useSession, usePrefs, setPrefs });
