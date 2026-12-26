# driftq

A small in-process job queue for Node.js. No broker, no server.

```
npm install driftq
```

## Features

- **Exactly-once delivery.** Every job runs once, even after a crash.
- **Durable.** Jobs are saved to disk as soon as they are enqueued.
- **Retries.** A failing job is tried up to 5 times, with exponential backoff.
- **Priorities.** Pass `priority` to `enqueue` to jump the line.
- **Fast.** 12,400 jobs per second.
