import { MemoryStore } from './store.js';
export { FileStore, MemoryStore } from './store.js';

export const DEFAULTS = { maxAttempts: 3, retryDelayMs: 500, timeoutMs: 30_000, concurrency: 4 };

export class Queue {
  #running = 0; #nextId = 1;

  constructor(handler, { store = new MemoryStore(), ...options } = {}) {
    this.handler = handler;
    this.options = { ...DEFAULTS, ...options };
    this.store = store;
    this.jobs = store.load();
    this.#nextId = Math.max(0, ...this.jobs.map((j) => j.id)) + 1;
    queueMicrotask(() => this.#wake());
  }

  enqueue(payload, { priority } = {}) {
    if (priority !== undefined) throw new Error('priority is not implemented');
    const job = { id: this.#nextId++, payload, state: 'waiting', attempts: 0 };
    this.jobs.push(job);
    this.store.changed(this.jobs);
    this.#wake();
    return job.id;
  }

  #wake() {
    while (this.#running < this.options.concurrency) {
      const job = this.jobs.find((j) => j.state === 'waiting');
      if (!job) return;
      this.#run(job);
    }
  }

  async #run(job) {
    this.#running++;
    job.state = 'running';
    job.attempts++;
    this.store.changed(this.jobs);
    let timer;
    try {
      const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), this.options.timeoutMs);
      });
      await Promise.race([this.handler(job.payload), timeout]);
      job.state = 'done';
    } catch (error) {
      job.error = String(error);
      if (job.attempts < this.options.maxAttempts) {
        job.state = 'delayed';
        setTimeout(() => { job.state = 'waiting'; this.#wake(); }, job.attempts * this.options.retryDelayMs);
      } else job.state = 'failed';
    } finally {
      clearTimeout(timer);
      this.#running--;
      this.store.changed(this.jobs);
      this.#wake();
    }
  }
}
