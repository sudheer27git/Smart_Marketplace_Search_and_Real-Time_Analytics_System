import crypto from 'node:crypto';
import { performance } from 'node:perf_hooks';

export function matchesProduct(p, category = 'Laptop', maxPrice = 60000) {
  return p.category === category && Number(p.price_inr) < maxPrice && Number(p.stock) > 0;
}
export function linearSearch(products, category = 'Laptop', maxPrice = 60000) {
  const ids = []; let operations = 0;
  for (const p of products) { operations++; if (matchesProduct(p, category, maxPrice)) ids.push(p.id); }
  return { ids, operations };
}
export function oracle(products, category = 'Laptop', maxPrice = 60000) {
  return products.filter(p => matchesProduct(p, category, maxPrice)).map(p => p.id).sort();
}
export function modelRow(n, blockSize = 8, workers = 4) {
  if (blockSize < 1 || workers < 1) throw new Error('blockSize and workers must be positive');
  return { n, ramScanComparisons: n, simulatedBlockReads: n ? Math.ceil(n / blockSize) : 0, idealisedWork: n, idealisedSpan: n ? Math.ceil(n / workers) + 1 : 0 };
}
export function measure(fn, repeats = 7) {
  const samples = [];
  for (let i = 0; i < repeats; i++) { const start = performance.now(); fn(); samples.push((performance.now() - start) / 1000); }
  const sorted = [...samples].sort((a, b) => a - b);
  return { medianSeconds: sorted[Math.floor(sorted.length / 2)], minSeconds: Math.min(...samples), maxSeconds: Math.max(...samples), repeats };
}
export class DoublingArray {
  constructor() { this.data = new Array(1); this.size = 0; this.copies = 0; this.history = []; }
  append(value) {
    if (this.size === this.data.length) { const old = this.data; this.data = new Array(old.length * 2); for (let i = 0; i < this.size; i++) this.data[i] = old[i]; this.copies += this.size; }
    this.data[this.size++] = value; this.history.push({ size: this.size, capacity: this.data.length, cumulativeCopies: this.copies });
  }
}
export function fingerprint(text, bits = 16) {
  if (!Number.isInteger(bits) || bits < 1 || bits > 128) throw new Error('bits must be 1..128');
  const digest = crypto.createHash('sha256').update(text).digest('hex');
  const value = BigInt(`0x${digest.slice(0, 32)}`) & ((1n << BigInt(bits)) - 1n);
  return value.toString();
}
export function fingerprintAnalysis(products, bits = 8) {
  const buckets = new Map();
  for (const p of products) { const key = fingerprint(p.description || '', bits); if (!buckets.has(key)) buckets.set(key, []); buckets.get(key).push(p); }
  const candidateBuckets = [...buckets.values()].filter(bucket => bucket.length > 1);
  const verifiedPairs = [];
  for (const bucket of candidateBuckets) for (let i = 0; i < bucket.length; i++) for (let j = i + 1; j < bucket.length; j++) if (bucket[i].description === bucket[j].description) verifiedPairs.push([bucket[i].id, bucket[j].id]);
  return { bits, candidateBuckets: candidateBuckets.map(b => b.map(p => ({ id: p.id, description: p.description }))), verifiedPairs, collisionCandidateCount: candidateBuckets.reduce((n, b) => n + b.length, 0) };
}
export function profileComparison(products) {
  const baseline = () => linearSearch(products).ids;
  const controlled = () => { const out = []; const add = out.push.bind(out); for (const p of products) if (p.category === 'Laptop' && p.price_inr < 60000 && p.stock > 0) add(p.id); return out; };
  const baselineResult = measure(baseline); const changedResult = measure(controlled);
  const correctness = JSON.stringify([...baseline()].sort()) === JSON.stringify([...controlled()].sort());
  return { baseline: baselineResult, controlledVariant: changedResult, correctnessParity: correctness, note: 'Microbenchmark results depend on runtime, machine load and JIT warm-up; treat them as evidence, not universal hardware claims.' };
}
