import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { setTimeout as sleep } from 'node:timers/promises';
import { FileStore, Queue } from '../src/queue.js';

test('a failing job gets three attempts in total, with linear delays', async () => {
  const at = [];
  const q = new Queue(async () => { at.push(Date.now()); throw new Error('no'); }, { retryDelayMs: 40 });
  q.enqueue('x');
  await sleep(300);
  assert.equal(at.length, 3);
  assert.equal(q.jobs[0].state, 'failed');
  assert.ok(at[1] - at[0] >= 38 && at[2] - at[1] >= 78);
});

test('a job that was running at a crash runs again', async () => {
  const path = join(mkdtempSync(join(tmpdir(), 'driftq-')), 'jobs.json');
  writeFileSync(path, JSON.stringify([{ id: 1, payload: 'x', state: 'running', attempts: 1 }]));
  const seen = [];
  const q = new Queue(async (p) => { seen.push(p); }, { store: new FileStore(path) });
  await sleep(20);
  assert.deepEqual(seen, ['x']);
  q.store.close();
});

test('a new job is not on disk until the next flush', () => {
  const path = join(mkdtempSync(join(tmpdir(), 'driftq-')), 'jobs.json');
  const q = new Queue(async () => {}, { store: new FileStore(path) });
  q.enqueue('x');
  assert.equal(existsSync(path), false);
  q.store.close();
  assert.equal(existsSync(path), true);
});

test('priority is rejected', () => {
  assert.throws(() => new Queue(async () => {}).enqueue('x', { priority: 1 }), /not implemented/);
});
