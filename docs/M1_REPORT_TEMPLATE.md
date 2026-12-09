# M1 — Baseline and computational-model selection (MERN)

## Environment
OS / CPU / RAM / Node.js / MongoDB / dataset / repetitions / warm-up policy:

## Correctness
Query: in-stock Laptop, price below INR 60,000. Expected IDs / observed IDs / oracle PASS or FAIL:

## Cost-model evidence
| N | RAM comparisons | Simulated block reads | Work | Idealised span | Measured median |
|---:|---:|---:|---:|---:|---:|
| 20 | | | | | |
| 100 | | | | | |
| 1000 | | | | | |

State block size, worker count and assumptions. Clearly separate simulated estimates from measured runtime.

## S2 hardware/layout evidence
Compare contiguous and indirect access. Separate measured Node.js timings from cache, branch, SIMD, NUMA and GPU trace reasoning.

## S3 amortised storage
Capacity progression, copies, total-copy bound, accounting argument and potential function.

## S4 fingerprints
Fingerprint width, candidate buckets, exact-verified pairs and at least one collision.

## S5 profiling
| Variant | Median | Min | Max | Repetitions | Correctness |
|---|---:|---:|---:|---:|---|
| Baseline | | | | | |
| Controlled change | | | | | |

Explain whether the change helped; do not overclaim.

## S6 design decision
Choose scan/index/batched/parallel approach for stated workload. Discuss time, memory, updates, hardware and crossover.

## Limitations, reproducibility and viva
Commands, assumptions, limitations, reproduction steps; explain why identical Big-O labels can yield different runtimes and when scan is appropriate.
