export const KEYS = { users: "ud-users", favs: "ud-favs", posts: "ud-posts-" };
const MAX_AGE = 10 * 60 * 1000; // 10 minutes

export function load(key, fallback) {
  try {
    const text = localStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function saveCache(key, data) {
  save(key, { time: Date.now(), data });
}

export function loadCache(key) {
  const cache = load(key, null);
  if (!cache || Date.now() - cache.time > MAX_AGE) return null;
  return cache.data;
}
