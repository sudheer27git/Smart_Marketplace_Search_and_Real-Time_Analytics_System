export function hash32(value, seed = 2166136261) {
  const text = String(value);
  let h = seed >>> 0;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  h ^= h >>> 16; h = Math.imul(h, 0x7feb352d) >>> 0;
  h ^= h >>> 15; h = Math.imul(h, 0x846ca68b) >>> 0;
  return (h ^ (h >>> 16)) >>> 0;
}
export const tokenize = value => String(value || '').toLowerCase().match(/[a-z0-9]+/g) || [];
export const median = values => {
  if (!values.length) return 0;
  const a = [...values].sort((x, y) => x - y); const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};
export const percentile = (values, p) => {
  if (!values.length) return 0;
  const a = [...values].sort((x, y) => x - y); const index = Math.min(a.length - 1, Math.max(0, Math.ceil(p * a.length) - 1));
  return a[index];
};
export function sampleEvents(events, fallbackSize = 100) {
  if (Array.isArray(events) && events.length) return events;
  return Array.from({ length: fallbackSize }, (_, i) => ({ event_id: `SYN-${i}`, timestamp: new Date( Date.UTC(2026, 0, 1) + i * 60000), event_type: i % 5 ? 'view' : 'search', product_id: `P${String((i % 100) + 1).padStart(4, '0')}`, anonymous_user_id: `U${String((i % 25) + 1).padStart(4, '0')}`, query_text: ['laptop','wireless headphones','portable computer'][i % 3] }));
}
export function sampleProducts(products, max = 1000) { return (products || []).slice(0, max); }
export function round(value, digits = 4) { const m = 10 ** digits; return Math.round(value * m) / m; }
export function topByScore(items, scoreFn, k = 10) { return items.map(item => ({ item, score: scoreFn(item) })).sort((a, b) => b.score - a.score).slice(0, k); }
