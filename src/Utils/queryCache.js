// src/utils/queryCache.js
const CACHE_PREFIX = 'app_query_cache_v1_';
function makeKey(key) { return CACHE_PREFIX + JSON.stringify(key); }
export function setCache(key, value, ttlSeconds = 60) {
  try { const payload = { value, expiresAt: Date.now() + ttlSeconds*1000 }; localStorage.setItem(makeKey(key), JSON.stringify(payload)); } catch(e) {}
}
export function getCache(key) {
  try {
    const raw = localStorage.getItem(makeKey(key));
    if (!raw) return null;
    const payload = JSON.parse(raw);
    if (payload.expiresAt && Date.now() > payload.expiresAt) { localStorage.removeItem(makeKey(key)); return null; }
    return payload.value;
  } catch(e) { return null; }
}
export function clearCache(key) { try { localStorage.removeItem(makeKey(key)); } catch(e){} }
