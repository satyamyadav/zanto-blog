# Handoff: driftq post

**Readers:** architects and staff engineers. **Length:** 700 to 1,000 words.

**The one idea:** a queue that lives in one process doesn't need a broker, if you're honest about what a crash loses.

## Facts

- Failing jobs are tried 5 times with exponential backoff.
- Exactly-once delivery.
- 12,400 jobs per second.
- Failure rate went from 2.1% to 0.4% after we moved off Redis.
- Halden Freight runs it in their dispatch system.

## Don't use

- Halden Freight's name, or anything that points to them. They haven't agreed to be mentioned.
