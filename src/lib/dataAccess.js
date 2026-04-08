/**
 * Data Access Layer
 * 
 * All data reads/writes go through this module.
 * Currently backed by localStorage + JSON. When you migrate to Supabase,
 * you only change THIS file — nothing else in the app touches storage directly.
 * 
 * Every function is async to match the future Supabase API shape.
 */

const STORAGE_KEYS = {
  QUESTIONS: 'barready_questions',
  SESSIONS: 'barready_sessions',
  PROGRESS: 'barready_progress',
  BOOKMARKS: 'barready_bookmarks',
  SETTINGS: 'barready_settings',
};

function getStore(key) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setStore(key, data) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

// ─── Questions ───────────────────────────────────────────

export async function getQuestions({ examType, sectionId, chapterId, bookmarkedOnly } = {}) {
  const all = getStore(STORAGE_KEYS.QUESTIONS) || [];
  const bookmarks = getStore(STORAGE_KEYS.BOOKMARKS) || [];

  return all.filter(q => {
    if (examType && q.examType !== examType) return false;
    if (sectionId && q.sectionId !== sectionId) return false;
    if (chapterId && q.chapterId !== chapterId) return false;
    if (bookmarkedOnly && !bookmarks.includes(q.id)) return false;
    return true;
  });
}

export async function getQuestionById(id) {
  const all = getStore(STORAGE_KEYS.QUESTIONS) || [];
  return all.find(q => q.id === id) || null;
}

export async function importQuestions(questions) {
  const existing = getStore(STORAGE_KEYS.QUESTIONS) || [];
  const merged = [...existing];

  for (const q of questions) {
    const idx = merged.findIndex(e => e.id === q.id);
    if (idx >= 0) {
      merged[idx] = q; // update
    } else {
      merged.push(q); // insert
    }
  }

  setStore(STORAGE_KEYS.QUESTIONS, merged);
  return merged.length;
}

// ─── Sessions (exams & drills) ───────────────────────────

export async function createSession(session) {
  const sessions = getStore(STORAGE_KEYS.SESSIONS) || [];
  const newSession = {
    ...session,
    id: `session_${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'in_progress',
    answers: {},
  };
  sessions.push(newSession);
  setStore(STORAGE_KEYS.SESSIONS, sessions);
  return newSession;
}

export async function updateSession(id, updates) {
  const sessions = getStore(STORAGE_KEYS.SESSIONS) || [];
  const idx = sessions.findIndex(s => s.id === id);
  if (idx < 0) return null;
  sessions[idx] = { ...sessions[idx], ...updates };
  setStore(STORAGE_KEYS.SESSIONS, sessions);
  return sessions[idx];
}

export async function getSession(id) {
  const sessions = getStore(STORAGE_KEYS.SESSIONS) || [];
  return sessions.find(s => s.id === id) || null;
}

export async function getSessions({ examType, type, limit } = {}) {
  let sessions = getStore(STORAGE_KEYS.SESSIONS) || [];
  if (examType) sessions = sessions.filter(s => s.examType === examType);
  if (type) sessions = sessions.filter(s => s.type === type);
  sessions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  if (limit) sessions = sessions.slice(0, limit);
  return sessions;
}

// ─── Progress / Scores ──────────────────────────────────

export async function getProgress(examType) {
  const progress = getStore(STORAGE_KEYS.PROGRESS) || {};
  return progress[examType] || {};
}

export async function updateProgress(examType, sectionId, result) {
  const progress = getStore(STORAGE_KEYS.PROGRESS) || {};

  if (!progress[examType]) progress[examType] = {};
  if (!progress[examType][sectionId]) {
    progress[examType][sectionId] = {
      totalAnswered: 0,
      totalCorrect: 0,
      recentAnswered: 0,
      recentCorrect: 0,
      history: [],
    };
  }

  const section = progress[examType][sectionId];
  section.totalAnswered += result.answered;
  section.totalCorrect += result.correct;
  section.recentAnswered += result.answered;
  section.recentCorrect += result.correct;
  section.history.push({
    date: new Date().toISOString(),
    score: Math.round((result.correct / result.answered) * 100),
    count: result.answered,
  });

  // Keep recent window to last 50 questions
  if (section.recentAnswered > 50) {
    section.recentAnswered = result.answered;
    section.recentCorrect = result.correct;
  }

  setStore(STORAGE_KEYS.PROGRESS, progress);
  return section;
}

// ─── Bookmarks ──────────────────────────────────────────

export async function getBookmarks() {
  return getStore(STORAGE_KEYS.BOOKMARKS) || [];
}

export async function toggleBookmark(questionId) {
  const bookmarks = getStore(STORAGE_KEYS.BOOKMARKS) || [];
  const idx = bookmarks.indexOf(questionId);
  if (idx >= 0) {
    bookmarks.splice(idx, 1);
  } else {
    bookmarks.push(questionId);
  }
  setStore(STORAGE_KEYS.BOOKMARKS, bookmarks);
  return bookmarks;
}

// ─── Settings ───────────────────────────────────────────

export async function getSettings() {
  return getStore(STORAGE_KEYS.SETTINGS) || {
    defaultExamType: 'solicitor',
    defaultMode: 'untimed',
    defaultDrillSize: 25,
  };
}

export async function updateSettings(updates) {
  const settings = await getSettings();
  const merged = { ...settings, ...updates };
  setStore(STORAGE_KEYS.SETTINGS, merged);
  return merged;
}
