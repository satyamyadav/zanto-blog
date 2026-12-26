# Benchmark

One run on one laptop (Apple M2, Node.js 24), 2026-11-20. 100,000 jobs, a handler that does nothing, concurrency 4.

| Store | Jobs per second |
| --- | --- |
| Memory (nothing saved) | 12,400 |
| File, flushed every second | 3,100 |
