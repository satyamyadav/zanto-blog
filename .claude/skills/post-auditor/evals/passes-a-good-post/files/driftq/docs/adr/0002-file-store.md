# 0002. Replace Redis with a file store

Status: Accepted (2026-11-10)

## Context

driftq runs inside one Node.js process. Running Redis only to hold its jobs meant one more service to operate.

## Options

- **Keep Redis.** Proven, and several processes could share a queue. One more service to run.
- **SQLite.** Durable writes for every job. Adds a native dependency.
- **A JSON file, written on a timer.** No dependency. Loses recent changes in a crash, and one process only.

## Decision

A JSON file, flushed every second. We accept losing up to one second of changes in a crash, because our jobs can be recreated from their source. Teams that can't recreate jobs should not use driftq.

## Consequences

- One process per file. Two processes would overwrite each other.
- Every flush writes the whole file, so cost grows with the number of stored jobs.
- In the week after 0.4.0 the job failure rate fell from 2.1% to 0.4%. The same release raised the handler timeout from 5 s to 30 s, and we have not separated the two effects.
