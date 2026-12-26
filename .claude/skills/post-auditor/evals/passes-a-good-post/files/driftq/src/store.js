import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';

export class MemoryStore {
  load() { return []; }
  changed() {}
  close() {}
}

export class FileStore {
  #timer; #jobs; #dirty = false;
  constructor(path, { flushMs = 1000 } = {}) { this.path = path; this.flushMs = flushMs; }

  load() {
    const saved = existsSync(this.path) ? JSON.parse(readFileSync(this.path, 'utf8')) : [];
    // Jobs that were running or between attempts when the process died go back in the queue.
    for (const job of saved) if (job.state === 'running' || job.state === 'delayed') job.state = 'waiting';
    return saved;
  }

  changed(jobs) {
    this.#jobs = jobs;
    this.#dirty = true;
    this.#timer ??= setInterval(() => this.flush(), this.flushMs).unref();
  }

  flush() {
    if (!this.#dirty) return;
    writeFileSync(`${this.path}.tmp`, JSON.stringify(this.#jobs));
    renameSync(`${this.path}.tmp`, this.path);
    this.#dirty = false;
  }

  close() { clearInterval(this.#timer); this.flush(); }
}
