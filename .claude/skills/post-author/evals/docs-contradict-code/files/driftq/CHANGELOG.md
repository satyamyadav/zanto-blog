# Changelog

## 0.4.0 (2026-11-18)

- Replaced the Redis store with a file store. Redis support is removed.
- `maxAttempts` default is now 3 (was 5).
- Backoff between attempts is now linear (was exponential).
- Handler timeout default is now 30 s (was 5 s).
- Workers are woken by an event instead of polling every 100 ms. p95 pick-up latency went from 80 ms to 20 ms.

## 0.3.0 (2026-08-02)

- First version used in our own services. Redis store, polling workers.
