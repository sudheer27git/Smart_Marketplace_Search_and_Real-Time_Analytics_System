import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runAdvancedSession, MAX_SUPPORTED_SESSION } from '../algorithm-labs/advancedService.js';
const products = JSON.parse(readFileSync(new URL('../../data/products_1000.json', import.meta.url), 'utf8'));
const events = JSON.parse(readFileSync(new URL('../../data/events_sample.json', import.meta.url), 'utf8'));

test('release session boundary is correct', () => { assert.equal(MAX_SUPPORTED_SESSION,36); });
for (let id=7; id<=MAX_SUPPORTED_SESSION; id++) {
  test(`Session ${id} executes and returns its own result`, () => {
    const result=runAdvancedSession(id,products,events);
    assert.equal(result.session,id);
    assert.ok(result.title);
  });
}
if (MAX_SUPPORTED_SESSION >= 7) test('Session 07 Fenwick and lazy segment tree pass oracle checks',()=>{const r=runAdvancedSession(7,products,events);assert.deepEqual(r.checks,{fenwick:true,lazy:true});});
if (MAX_SUPPORTED_SESSION >= 12) test('Session 12 Mo answers equal naive oracle',()=>{const r=runAdvancedSession(12,products,events);assert.ok(r.queries.every(q=>q.correct));});
