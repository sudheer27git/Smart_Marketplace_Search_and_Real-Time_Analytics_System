# CO1 evidence checklist — MERN edition

- [ ] S1: Run 20/100/1000 record cases; verify oracle PASS; record operation counts and model assumptions.
- [ ] S2: Record contiguous vs indirect timings; separately discuss cache hierarchy, branch prediction, SIMD, NUMA and GPU host/device transfers. Do not claim the JS timer measures hardware counters.
- [ ] S3: Capture capacity progression 1,2,4,8… and copy counts; derive accounting and potential arguments.
- [ ] S4: Compare 2/4/8/16-bit fingerprints; demonstrate candidate collisions; verify exact text before equality.
- [ ] S5: Record baseline and controlled-variant median/min/max, repetitions, environment and correctness parity.
- [ ] S6: Compare scan and batched exact-ID lookup; discuss workload, memory, updates and crossover. Explain why ID lookup is not multi-attribute search.
- [ ] Complete the M1 report with OS, CPU, RAM, Node version, MongoDB version, dataset, repetitions and limitations.
