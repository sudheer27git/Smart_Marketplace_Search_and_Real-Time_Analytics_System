# Algorithm implementation and scope notes

Release: CO1 + CO2 + CO3 + CO4 + CO5 + CO6; Sessions 1-36.

## CO1 - Sessions 01-06

### Session 01-06
**Baseline scan, cost models, layout timing proxy, doubling buffer, fingerprint candidates with exact verification, profiling comparison and model choice.**
Implemented in the source CO1 MERN project.

## CO2 - Sessions 07-12

### Session 07
**Fenwick tree point updates/range sums and lazy segment-tree range-add/range-sum.**
Implemented and checked against fixed fixtures.

### Session 08
**Path-copying persistent segment tree; old roots remain queryable.**
Implemented for an eight-value teaching fixture.

### Session 09
**Suffix array and Kasai LCP on a small concatenated text fixture; document separator retained.**
Suffix sorting is deliberately simple for inspectability; DC3/radix construction is a guided trace.

### Session 10
**Suffix automaton substring membership with states, suffix links and clones.**
Implemented for a single string; multi-document mapping must be explicit.

### Session 11
**Heavy-light decomposition path aggregate plus dynamic-forest link/cut trace.**
HLD implemented on a sample tree; link-cut tree is a trace, not a production implementation.

### Session 12
**Mo offline range-distinct processing and comparison with naive oracle.**
Implemented for a fixed event array; block-decomposition is discussed as a comparison.

## CO3 - Sessions 13-18

### Session 13
**Bloom membership filter and observed false positives.**
Implemented standard Bloom filter; scalable/counting/cuckoo variants are guided traces.

### Session 14
**HyperLogLog estimate, precision sweep, exact-set comparison and compatible register merge concept.**
Small teaching HLL with linear-counting correction; report observed errors.

### Session 15
**Count-Min Sketch width/depth parameters and query-frequency estimates.**
Implemented for nonnegative updates.

### Session 16
**Centroid-compressed quantile sketch compared with exact p50/p95/p99.**
t-digest-inspired teaching sketch, not canonical t-digest; no strict universal error guarantee.

### Session 17
**MinHash signatures, Jaccard reference and SimHash Hamming comparison.**
Candidate generation/LSH banding remains a guided trace; exact verification is required.

### Session 18
**Misra-Gries bounded heavy-hitter candidates compared with exact ranking.**
Implemented Misra-Gries; Space-Saving is a comparison trace.

## CO4 - Sessions 19-24

### Session 19
**Exact top-k cosine reference over deterministic fixed-dimensional token-hash vectors.**
Vectors are synthetic mechanics fixtures, not trained semantic embeddings.

### Session 20
**Euclidean, Manhattan, cosine, inner product, angular distance and random-projection hash signature.**
Implemented small deterministic vector metrics.

### Session 21
**KD-tree nearest-neighbour search compared with exact scan and recall@k.**
KD-tree implemented; ball-tree is a guided comparison.

### Session 22
**Navigable kNN graph search, exact recall comparison and simulated page accounting.**
Educational graph walk only; not full HNSW, NSG or DiskANN.

### Session 23
**IVF cluster/probe sweep and PQ code-size trace.**
Deterministic educational trace; not a trained production quantizer or OPQ implementation.

### Session 24
**Vector candidate integration with structured filter before/after search comparison.**
Prefilter/postfilter behaviour is measured on the same synthetic vectors.

## CO5 - Sessions 25-30

### Session 25
**Single-pass bounded summary counters, HLL and CMS with explicit summary state.**
Processor does not duplicate raw events in its summaries; replay source remains in MongoDB.

### Session 26
**Sliding-window event aggregation and fixed-size reservoir sample.**
Reservoir sample scope is full stream, not current window.

### Session 27
**HLL distinct estimates, compatible partition merge and hourly exact buckets.**
No arbitrary deletion from cumulative HLL; bucket expiry has boundary limitations.

### Session 28
**CMS frequency point estimates and exact set overlap/Jaccard references.**
Join-size sketch estimator is an assumptions-guided trace, not an unsupported HLL subtraction.

### Session 29
**LRU vs offline OPT paging trace and a two-period demand-shift score.**
OPT is an offline comparison bound; drift score is a simple replay metric.

### Session 30
**Deterministic queue/batch burst simulation with overload/coalescing counters.**
Not a live broker/stream processor; production retry, durability and late-event policies are out of scope.

## CO6 - Sessions 31-36

### Session 31
**Inverted index postings, Boolean AND and reversible gap encoding.**
Built from tokenized synthetic product text.

### Session 32
**BM25 scoring, query processing and explicit tokenization conventions.**
Uses a simple lowercase alphanumeric tokenizer; no silent stemming/lemmatization.

### Session 33
**Reciprocal Rank Fusion combining lexical and vector result lists.**
Deduplicates by product ID and adds reciprocal rank contributions.

### Session 34
**Rule-based second-stage reranking and catalogue-version-aware cache key.**
Reranker is transparent heuristic, not cross-encoder; cache key demo, not distributed cache.

### Session 35
**Two-shard fan-out, sorted merge, failover policy trace, MRR/NDCG calculation.**
Shard and replica availability are local simulations; relevance judgments are synthetic.

### Session 36
**Integrated filtered hybrid retrieval, release-evidence summary and correctness checks.**
Local synthetic academic prototype only; no production deployment/payment/customer data.

## General project boundary

The supplied course handout requires a local synthetic prototype, not a commercial deployment. Payment processing, real customer data, paid APIs and production deployment are outside scope. The code uses MongoDB for the MERN app; PostgreSQL is delivered as a separate relational companion.
