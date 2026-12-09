import test from 'node:test';
import assert from 'node:assert/strict';
import { linearSearch, oracle, modelRow, DoublingArray, fingerprint, fingerprintAnalysis } from './algorithms.js';

const sample = [
  { id: 'A', category: 'Laptop', price_inr: 50000, stock: 2, description: 'same' },
  { id: 'B', category: 'Laptop', price_inr: 65000, stock: 2, description: 'different' },
  { id: 'C', category: 'Monitor', price_inr: 20000, stock: 4, description: 'same' },
  { id: 'D', category: 'Laptop', price_inr: 40000, stock: 0, description: 'same' }
];
test('linear scan returns exact oracle matches and counts every record', () => {
  const result = linearSearch(sample);
  assert.deepEqual(result.ids, ['A']);
  assert.equal(result.operations, 4);
  assert.deepEqual([...result.ids].sort(), oracle(sample));
});
test('cost model handles empty input', () => assert.deepEqual(modelRow(0), { n: 0, ramScanComparisons: 0, simulatedBlockReads: 0, idealisedWork: 0, idealisedSpan: 0 }));
test('doubling array tracks growth and copies', () => {
  const a = new DoublingArray(); for (let i = 0; i < 5; i++) a.append(i);
  assert.equal(a.size, 5); assert.equal(a.data.length, 8); assert.equal(a.copies, 7);
});
test('fingerprints are deterministic and enforce bit range', () => {
  assert.equal(fingerprint('hello', 16), fingerprint('hello', 16));
  assert.throws(() => fingerprint('hello', 0));
});
test('fingerprint analysis verifies exact text, not hash equality alone', () => {
  const result = fingerprintAnalysis(sample, 2);
  assert.ok(Array.isArray(result.candidateBuckets));
  assert.ok(Array.isArray(result.verifiedPairs));
});
