# Session Map - CO1 + CO2 + CO3 + CO4 + CO5 + CO6 (Sessions 1-36)

Extracted from the supplied AEDS Project Based Session Plan. Each artifact uses the PDF naming convention `Lxx_Txx`.

## Session 01: Computational models and project baseline
**CO1 | Algorithm Engineering and Hardware Aware Analysis**
**Problem:** Start with 20 product records and the request to find all in-stock laptops below a price limit. A full scan is correct, but its growth cost is unknown.
**Learning outcome:** Compare operation counts, block transfers and parallel work/span for catalogue search.
**Lecture activity:** Introduce the project; trace a linear catalogue scan under RAM, external-memory and cache-oblivious reasoning. Contrast PRAM idealisations with a work–span model.
**Tutorial implementation:** Load a small catalogue, implement exact linear search and a correctness oracle; record operation counts and simulate block reads.
**Acceptance check:** Trace a scan by hand, then run it at three sizes. Compare returned IDs with a manually checked list; state assumptions for sequential, block and parallel costs.
**Deliverable:** Baseline code and cost-model sheet; explain why identical Big O costs can give different run times.

## Session 02: Hardware performance bottlenecks
**CO1 | Algorithm Engineering and Hardware Aware Analysis**
**Problem:** Reuse the L1 scan with identical products stored contiguously and through indirect references. Equal operation counts may produce different elapsed times.
**Learning outcome:** Relate catalogue-processing performance to memory layout and hardware limits.
**Lecture activity:** Predict cache, branch-prediction and SIMD effects; discuss NUMA placement and GPU memory hierarchy with a supplied trace.
**Tutorial implementation:** Compare contiguous and indirect access on identical data. Use a supplied C++ profiling example for hardware counters if available; identify timing confounders.
**Acceptance check:** Predict and measure sequential versus scattered access. Explain branch- heavy versus branch-light filtering and SIMD suitability; trace NUMA locality and host/device transfer costs.
**Deliverable:** Profiling log and one bottleneck explanation; distinguish measured observations from simulated or supplied traces.

## Session 03: Amortised analysis of growing event storage
**CO1 | Algorithm Engineering and Hardware Aware Analysis**
**Problem:** Incoming events are appended to a buffer. Most appends are cheap, but occasional resizing causes a delay.
**Learning outcome:** Derive amortised append cost with accounting and potential methods.
**Lecture activity:** Trace event-buffer growth and resizing; derive total copying cost and show why an expensive append does not imply expensive average appends.
**Tutorial implementation:** Implement a doubling buffer or instrument a supplied one; log capacity, copies and append cost across a sequence.
**Acceptance check:** For capacities 1, 2, 4 and 8, record copies after each append. Derive a linear total-copy bound and show one expensive operation alongside a constant amortised cost.
**Deliverable:** Accounting and potential derivations plus empirical copy counts; explain amortised versus average-case analysis.

## Session 04: Expected complexity and fingerprints
**CO1 | Algorithm Engineering and Hardware Aware Analysis**
**Problem:** Repeated catalogue descriptions arrive during ingestion. Comparing every new description with all earlier text is expensive.
**Learning outcome:** Analyse a randomised catalogue lookup with explicit collision assumptions.
**Lecture activity:** Explain expected hash-table lookup, random seeds and fingerprint collision risk. Contrast expected, worst-case and amortised costs.
**Tutorial implementation:** Build a fingerprint-based duplicate candidate check; compare every candidate against exact content and vary hash width on a toy example.
**Acceptance check:** Use a deliberately tiny fingerprint space to force a collision. Confirm unequal strings are not merged; compare candidate checks with naive pairwise comparisons.
**Deliverable:** Collision experiment and expected-cost explanation; demonstrate that a matching fingerprint does not prove equality.

## Session 05: Profiling driven optimisation
**CO1 | Algorithm Engineering and Hardware Aware Analysis**
**Problem:** The ingestion/search baseline now has buffers and hashing, but the team does not know which operation dominates time.
**Learning outcome:** Use measurements to select and validate an optimisation.
**Lecture activity:** Read a profile of catalogue ingestion or search; identify the dominant cost and compare algorithmic versus constant- factor changes.
**Tutorial implementation:** Profile the baseline, optimise one measured bottleneck and rerun identical correctness and performance tests.
**Acceptance check:** Collect a reproducible profile, change one factor, rerun correctness checks and compare repeated trials. Do not optimise against unrelated data.
**Deliverable:** Before/after profile with hardware and workload details; justify the improvement or report no improvement honestly.

## Session 06: Choosing a computational model
**CO1 | Algorithm Engineering and Hardware Aware Analysis**
**Problem:** The team has several faster-looking versions but no justified selection for the expected workload.
**Learning outcome:** Defend an algorithm choice under workload and resource constraints.
**Lecture activity:** Compare scan, hashing and batched access under RAM, I/O and parallel models; relate choices to Indian product and high-performance systems.
**Tutorial implementation:** Complete milestone M1: benchmark several catalogue sizes and explain crossover points and hardware limits.
**Acceptance check:** Present M1 on small/large catalogues and batched requests. Explain where a scan remains appropriate and where an index or parallel design is justified.
**Deliverable:** M1 report and individual viva; select a baseline design using measured time, memory and complexity.

## Session 07: Range queries and lazy updates
**CO2 | Advanced Data Structures**
**Problem:** An analyst asks total sales between day 3 and day 9 while new sales arrive; a manager applies stock adjustments to a stable index range.
**Learning outcome:** Implement range aggregates and distinguish Fenwick and lazy segment-tree workloads.
**Lecture activity:** Use daily sales totals for Fenwick queries and indexed inventory batches for lazy segment updates; trace update/query invariants.
**Tutorial implementation:** Implement Fenwick point-update/range-sum operations and a guided lazy range-add/range-sum tree; compare to a naive array.
**Acceptance check:** Implement point update/range sum and guided lazy range add/range sum. Test single-element, full-range and overlapping updates against an array.
**Deliverable:** Randomised oracle tests including empty and boundary ranges; operation-time comparison and complexity explanation.

## Session 08: Persistent catalogue snapshots
**CO2 | Advanced Data Structures**
**Problem:** After an inventory update, an analyst must reproduce yesterday’s total. An in-place tree has lost that state.
**Learning outcome:** Query historical states without corrupting earlier versions.
**Lecture activity:** Compare copy-on-write, fat-node and path-copying persistence; trace a stock update and access to previous roots.
**Tutorial implementation:** Implement path-copying in a small tree; compare with full snapshot copies and trace a fat-node alternative.
**Acceptance check:** Create versions V0, V1 and V2. Query V0 after both updates; compare with full copying. Trace fat-node access and explain the chosen persistence semantics.
**Deliverable:** Version-consistency tests and memory growth table; explain partial versus full persistence where applicable.

## Session 09: Suffix arrays and longest common prefixes
**CO2 | Advanced Data Structures**
**Problem:** A manager must locate an exact substring or repeated phrase in many product descriptions without scanning all text for every request.
**Learning outcome:** Use suffix order and LCP to answer description substring queries.
**Lecture activity:** Construct a toy suffix array and LCP; explain the DC3 construction stages using a guided trace and unique separators between descriptions.
**Tutorial implementation:** Build or use a supplied suffix array; implement LCP or a query wrapper and compare substring results with direct scanning.
**Acceptance check:** Build a tiny suffix array/LCP by hand; trace DC3 sample sorting, rank naming and merging. Test an absent substring and one spanning a separator.
**Deliverable:** Suffix/LCP trace, correct document boundaries and query tests; explain construction versus query cost.

## Session 10: Suffix automata for description text
**CO2 | Advanced Data Structures**
**Problem:** The same substring service must support repeated membership checks; the team needs an alternative to sorted suffixes.
**Learning outcome:** Trace and use a suffix automaton for substring membership.
**Lecture activity:** Explain states, transitions, suffix links and clones on a short product description; contrast with suffix-array search.
**Tutorial implementation:** Extend a supplied automaton and run substring queries; compare its results and state count with the suffix-array experiment.
**Acceptance check:** Trace a clone on a short repeated string, then compare guided automaton queries with L9 results. Handle multi-document mapping explicitly or use per-document automata for the fixture.
**Deliverable:** Transition trace and exact-match tests; explain which repeated text operations suit each structure.

## Session 11: Category tree queries and dynamic forests
**CO2 | Advanced Data Structures**
**Problem:** The analyst wants path totals in a category hierarchy, and the manager may move a category to another valid parent.
**Learning outcome:** Select a tree technique for fixed and changing catalogue relationships.
**Lecture activity:** Use heavy-light decomposition for path aggregates in a category tree; trace link, cut and path access in a link-cut tree on a small forest.
**Tutorial implementation:** Implement guided HLD path queries and trace supplied link-cut operations when a category is moved; compare with a naive traversal.
**Acceptance check:** Verify HLD against naive paths. Trace a legal cut/link with supplied link-cut code and reject a cycle-producing move; note that a static decomposition needs rebuilding.
**Deliverable:** Correct path aggregates and a dynamic-forest trace; justify when the extra complexity is warranted.

## Session 12: Offline query processing and exact service review
**CO2 | Advanced Data Structures**
**Problem:** The analyst submits hundreds of historical range-distinct queries together. Answering them independently repeats work.
**Learning outcome:** Compare online and offline approaches for catalogue analytics.
**Lecture activity:** Teach square-root decomposition and Mo’s ordering for offline range-distinct queries; discuss the handout wording “sort decomposition” through sorted-block experiments.
**Tutorial implementation:** Run guided Mo and block-decomposition queries on a fixed view-event array; integrate selected exact services for M2.
**Acceptance check:** Count distinct product IDs in fixed event intervals; compare Mo movement counts and naive results. Run a sorted-block count query and a square-root block trace.
**Deliverable:** M2 tests and query-movement counts; justify online/offline choices and show all advanced-structure artifacts.

## Session 13: Bloom filters for catalogue membership
**CO3 | Probabilistic Data Structures**
**Problem:** Importing mostly new product IDs triggers many unnecessary exact database checks; the filter must also grow or support deletion in variants.
**Learning outcome:** Design a membership prefilter with quantified false-positive risk.
**Lecture activity:** Derive bit-array sizing and hash-count effects; explain scalable and counting variants and why ordinary Bloom filters cannot safely delete. Compare cuckoo filters as a distinct approximate-membership alternative.
**Tutorial implementation:** Implement a Bloom filter before exact ID lookup; test inserted and absent IDs. Trace scalable growth, counting-filter deletion and cuckoo-filter insertion, relocation and deletion using supplied examples.
**Acceptance check:** Build and size a basic Bloom filter. Measure false positives; trace scalable growth, counting deletion and cuckoo relocation/deletion. Show why untracked ordinary Bloom deletion is unsafe.
**Deliverable:** Observed false-positive rate versus expectation and memory use; verify no false negatives under valid standard-filter operations.

## Session 14: HyperLogLog for unique visitors
**CO3 | Probabilistic Data Structures**
**Problem:** The dashboard needs unique-visitor counts, but storing every visitor ID consumes growing memory.
**Learning outcome:** Estimate distinct users and explain the accuracy–memory trade-off.
**Lecture activity:** Trace hashing, register selection and leading-zero statistics; distinguish an approximate estimate from an exact count.
**Tutorial implementation:** Use a guided HyperLogLog implementation on repeated visitor IDs, vary register count and compare with an exact set.
**Acceptance check:** Replay repeat and distinct IDs, compare with an exact set over several seeds, and test tiny-cardinality handling in the supplied implementation.
**Deliverable:** Relative-error and memory table over several seeds; explain small-cardinality handling and merge assumptions.

## Session 15: Count Min Sketch for query frequency
**CO3 | Probabilistic Data Structures**
**Problem:** The analyst asks how often a particular search query occurred, but the number of different queries is large.
**Learning outcome:** Estimate query counts and explain one-sided error for nonnegative updates.
**Lecture activity:** Derive width/depth parameter roles and collision-driven overestimation; trace an update and minimum-counter query.
**Tutorial implementation:** Implement Count-Min Sketch; vary width and depth on a skewed query stream and compare with an exact frequency map.
**Acceptance check:** Choose width/depth from a declared epsilon and delta, update a skewed stream, and compare query estimates with exact counts; include a rare collided query.
**Deliverable:** Frequency-error table and parameter rationale; state the nonnegative-update assumption and probability guarantee.

## Session 16: Latency percentiles with t digest
**CO3 | Probabilistic Data Structures**
**Problem:** Average response time looks acceptable while some users experience very slow search. Exact storage of all timings is expensive.
**Learning outcome:** Estimate tail latency and distinguish empirical accuracy from formal bounds.
**Lecture activity:** Explain why mean latency hides slow requests; trace centroid compression and discuss t-digest’s practical tail accuracy.
**Tutorial implementation:** Use a supplied t-digest on simulated response times; compare median, p95 and p99 with exact quantiles at several compression settings.
**Acceptance check:** Insert known latency values and compare p50/p95/p99 with exact quantiles. Vary compression and report value/rank error with the chosen exact quantile convention.
**Deliverable:** Quantile-error and memory comparison; avoid claiming a universal strict error bound for t-digest.

## Session 17: Duplicate listings and locality sensitive hashing
**CO3 | Probabilistic Data Structures**
**Problem:** Sellers submit lightly edited versions of the same description. Exact fingerprints miss these near duplicates.
**Learning outcome:** Compare set similarity and fingerprint similarity for duplicate candidates.
**Lecture activity:** Explain shingles, Jaccard similarity, MinHash signatures, LSH banding and SimHash Hamming distance.
**Tutorial implementation:** Create exact and edited duplicate descriptions; run guided MinHash/LSH and SimHash candidate generation with exact verification.
**Acceptance check:** Create labelled edited pairs, choose shingles and thresholds, and compare candidate precision/recall with exact set similarity. Never equate SimHash distance with Jaccard directly.
**Deliverable:** Candidate precision/recall and threshold comparison; explain false positives and missed duplicates.

## Session 18: Heavy hitters and approximation review
**CO3 | Probabilistic Data Structures**
**Problem:** A business user asks for the most frequent products, not the count of a known product. Memory is limited.
**Learning outcome:** Select a bounded-memory summary with appropriate guarantees.
**Lecture activity:** Trace Misra–Gries and Space-Saving; contrast frequent-item discovery with Count-Min point queries and review error guarantees.
**Tutorial implementation:** Compare algorithms on a known skewed stream; finish M3 with exact references for every approximate output.
**Acceptance check:** Trace counter decrements/replacements, compare retained candidates with an exact frequency ranking and explain threshold guarantees and possible ordering errors.
**Deliverable:** M3 error/space report and individual derivation; state which guarantees are deterministic, probabilistic or empirical.

## Session 19: Dimensionality and exact vector retrieval
**CO4 | Vector Search and High Dimensional Similarity**
**Problem:** A customer searches “portable computer”, while relevant descriptions say “lightweight laptop”. Exact substring search cannot express meaning.
**Learning outcome:** Establish an exact similarity-search reference and explain dimensionality effects.
**Lecture activity:** Represent product text with supplied fixed vectors; explain distance concentration and why low-dimensional intuition can fail.
**Tutorial implementation:** Build exhaustive top-k search; vary dimension and catalogue size using fixed vectors and record exact neighbour IDs.
**Acceptance check:** Load fixed vectors, calculate a tiny exact top-k manually, then benchmark exhaustive retrieval at multiple sizes/dimensions. Keep filters consistent.
**Deliverable:** Exact ground truth and scaling plots; explain that neighbour recall and user relevance are different measures.

## Session 20: Distance metrics and projection hashing
**CO4 | Vector Search and High Dimensional Similarity**
**Problem:** Vector retrieval changes when vectors are rescaled or when a different similarity measure is chosen.
**Learning outcome:** Choose distance measures and matching LSH families.
**Lecture activity:** Work examples of Euclidean, cosine, dot product, Manhattan and Hamming measures; cover random projections and p-stable LSH.
**Tutorial implementation:** Normalise appropriate vectors, compare neighbour rankings and implement a small projection-hash candidate search.
**Acceptance check:** Compute all five measures on suitable toy representations. Normalise text vectors where needed; compare a random-hyperplane and a p-stable hashing trace.
**Deliverable:** Metric-choice sheet and candidate recall; explain when cosine and dot-product rankings coincide.

## Session 21: KD trees and ball trees
**CO4 | Vector Search and High Dimensional Similarity**
**Problem:** Exhaustive vector comparison becomes slow, so the team tries spatial partitioning to skip unlikely candidates.
**Learning outcome:** Measure the limits of tree-based nearest-neighbour search.
**Lecture activity:** Trace tree partitions and pruning bounds; predict how increasing dimension changes pruning effectiveness.
**Tutorial implementation:** Compare KD-tree and ball-tree retrieval with exact search on low- and high-dimensional vectors.
**Acceptance check:** Use the same vectors and k for tree/scan runs; verify exact neighbours where exact queries are used and record nodes or candidates examined.
**Deliverable:** Recall/correctness and latency plots by dimension; identify the measured crossover rather than assuming trees always win.

## Session 22: Graph indexes and disk based ANN
**CO4 | Vector Search and High Dimensional Similarity**
**Problem:** High-dimensional tree search prunes poorly, and a larger catalogue may not fit entirely in memory.
**Learning outcome:** Explain graph navigation and tune a graph index against exact neighbours.
**Lecture activity:** Trace HNSW layers and NSG navigation; explain the purpose of DiskANN and disk-aware search using a supplied I/O trace.
**Tutorial implementation:** Use a guided HNSW index; vary search effort and graph settings. Compare NSG and DiskANN designs through supplied experiments.
**Acceptance check:** Tune HNSW search effort, trace NSG candidate navigation, and inspect a supplied DiskANN disk-read experiment. Label what was executed versus demonstrated.
**Deliverable:** Recall@k, build time, query latency and memory table; label locally measured versus supplied results.

## Session 23: Inverted files and vector quantization
**CO4 | Vector Search and High Dimensional Similarity**
**Problem:** The team needs a lower-memory vector index and accepts some loss of exact-neighbour recall.
**Learning outcome:** Evaluate compressed vector indexing and its approximation losses.
**Lecture activity:** Explain coarse IVF assignment, PQ subspaces/codebooks, OPQ rotation and residual encoding on a toy vector set.
**Tutorial implementation:** Use guided IVF/PQ experiments; vary probes and code sizes, and trace OPQ/residual alternatives with provided data.
**Acceptance check:** Train the quantizer on permitted training vectors, sweep probes/code size and calculate toy reconstruction errors. Compare OPQ/residual traces against PQ.
**Deliverable:** Recall–memory–latency comparison and quantization-error trace; separate index-training data from evaluation queries.

## Session 24: Vector service integration and trade offs
**CO4 | Vector Search and High Dimensional Similarity**
**Problem:** The team must select an index for filtered product search and explain how it will later combine with keyword matching.
**Learning outcome:** Select a vector index and integrate it with structured filters.
**Lecture activity:** Compare LSH, tree, graph and IVF/PQ methods; discuss GenAI/RAG and recommendation contexts in India and introduce hybrid retrieval.
**Tutorial implementation:** Complete M4 using a fixed query set; apply price/category filters and document prefilter/postfilter consequences.
**Acceptance check:** Demonstrate prefilter versus postfilter with restrictive price/category filters; select a measured configuration and specify how lexical candidates will later be fused.
**Deliverable:** M4 index-selection report with recall, memory, build time and latency; explain the plan for later BM25 fusion.

## Session 25: Streaming model and bounded state
**CO5 | Streaming and Online Algorithms**
**Problem:** The project’s event list grows continuously. Exact retained history cannot remain the default in-memory analytics state.
**Learning outcome:** Process an event stream in one pass with bounded analytics state.
**Lecture activity:** Contrast batch and streaming models, single-pass processing and sublinear memory; identify state that grows with input length.
**Tutorial implementation:** Build an event iterator and aggregation interface; replay increasing stream lengths and monitor analytics memory.
**Acceptance check:** Replay progressively longer streams through the M3 summaries without retaining raw events in the processor; measure state and separate disk logs from analytics memory.
**Deliverable:** Stream contract and state-size report; separate retained raw data from bounded-memory summaries.

## Session 26: Sliding windows and reservoir sampling
**CO5 | Streaming and Online Algorithms**
**Problem:** Lifetime counts hide what is popular now; retaining all recent raw events can also be expensive.
**Learning outcome:** Implement recent-activity aggregation and an unbiased fixed-size sample.
**Lecture activity:** Trace sliding/tumbling windows, expiration and event-time versus processing-time choices; derive reservoir inclusion probability.
**Tutorial implementation:** Implement a windowed trend counter and reservoir sampler; test boundary timestamps and repeated sampling runs.
**Acceptance check:** Test events exactly at the chosen window boundary. Implement reservoir replacement and verify near-equal inclusion across many seeded runs; label its time scope.
**Deliverable:** Window oracle tests and sampling-frequency check; explicitly document late-event handling and retained state.

## Session 27: Distinct counting in continuous streams
**CO5 | Streaming and Online Algorithms**
**Problem:** An analyst asks both lifetime and recent unique visitors across event partitions. Summing counts double-counts shared users.
**Learning outcome:** Compare streaming distinct estimates and valid sketch merging.
**Lecture activity:** Trace Flajolet–Martin and HyperLogLog; explain why a standard cumulative sketch does not support arbitrary deletion for sliding windows.
**Tutorial implementation:** Compare FM/HLL with exact counts; merge compatible partition sketches and use time buckets for approximate recent counts.
**Acceptance check:** Compare FM/HLL to exact distinct sets, merge overlapping-user partitions and test bucket expiry. Report the approximation caused by partial boundary buckets.
**Deliverable:** Distinct-count error and merge tests; document bucket boundary error and avoid invalid subtraction of HLL sketches.

## Session 28: Frequency summaries joins and set operations
**CO5 | Streaming and Online Algorithms**
**Problem:** The analyst needs frequent queries, overlap of active-user sets and an estimate of matching activity across two streams without storing all records.
**Learning outcome:** Use sketches for streaming frequency and explain limits of composition.
**Lecture activity:** Revisit Count-Min and heavy hitters; show a frequency-vector join-size estimate with stated sketch assumptions and MinHash set similarity.
**Tutorial implementation:** Replay skewed query events; compare estimates with exact maps and a small exact join. Examine a supported union/intersection estimator.
**Acceptance check:** Compare a small exact join-size calculation with a supplied sketch estimator; estimate set overlap with documented assumptions and report error. Do not subtract HLL registers.
**Deliverable:** Frequency/join/set error table; state estimator assumptions and do not infer arbitrary intersections by adding sketch registers.

## Session 29: Online decisions and concept drift
**CO5 | Streaming and Online Algorithms**
**Problem:** Yesterday’s popular queries no longer dominate, making a fixed cache allocation and static trend thresholds ineffective.
**Learning outcome:** Analyse an online cache decision and detect a simulated demand change.
**Lecture activity:** Trace paging and LRU under a declared cache-size/adversary model; explain competitive ratio versus measured hit rate and demand-shift detection.
**Tutorial implementation:** Compare LRU with an offline optimal trace on a small sequence; monitor window frequencies before and after a planted shift.
**Acceptance check:** Trace a small paging sequence for LRU and offline optimum; then introduce a planted demand shift and vary alarm thresholds. Separate competitive bounds from measured hit rate.
**Deliverable:** Competitive-analysis worksheet, cache results and drift alarms; report detection delay and false alarms separately.

## Session 30: Real time pipeline integration
**CO5 | Streaming and Online Algorithms**
**Problem:** Separate stream components work in isolation, but replay bursts, duplicates and delayed events may produce inconsistent dashboard values.
**Learning outcome:** Integrate bounded-memory analytics and evaluate overload behaviour.
**Lecture activity:** Discuss aggregation, backpressure, replay and duplicate events; connect to Indian ad-tech, fraud analytics and retail systems without claiming a deployed fraud detector.
**Tutorial implementation:** Complete M5: connect event replay, windows, sketches and dashboard; inject duplicates and delayed events under a documented policy.
**Acceptance check:** Connect summaries and windows, replay a burst and a distribution shift, inject duplicates/late events and check the declared policies against a small exact reference.
**Deliverable:** M5 throughput/state report and fault-case tests; demonstrate the response to a changing popular category.

## Session 31: Inverted index and posting lists
**CO6 | Production Search and Retrieval Systems**
**Problem:** The search service still needs efficient exact lexical candidates before ranking; scanning every description repeats work.
**Learning outcome:** Build an exact keyword index with efficient posting operations.
**Lecture activity:** Trace token-to-document postings, sorted intersections, gap encoding and skip pointers; compare with baseline scanning. Teach skip lists as a multi-level ordered structure and contrast them with static skip pointers in postings.
**Tutorial implementation:** Implement an inverted index and posting intersection; add a guided gap codec and compare with uncompressed storage. Trace or complete a guided skip-list insertion/search and compare its role with posting-list skips.
**Acceptance check:** Build postings, verify AND-query IDs against scans, encode/decode gaps and test skip-pointer traversal. Record index size and build time.
**Deliverable:** Posting and codec round-trip tests; document frequency/position choices and index build/query costs.

## Session 32: BM25 and query processing
**CO6 | Production Search and Retrieval Systems**
**Problem:** Boolean keyword matches return many products in an arbitrary order and miss some linguistic variants.
**Learning outcome:** Rank products by lexical evidence and preserve query constraints.
**Lecture activity:** Work a BM25 example; explain tokenization, stemming, lemmatization and synonym expansion, including their failure modes.
**Tutorial implementation:** Implement BM25 with a documented formula; compare query-processing variants and keep price/category constraints structured.
**Acceptance check:** Work one score manually; compare tokenizer, stemming, lemmatization and controlled synonyms on known examples. Preserve filters separately from text ranking.
**Deliverable:** Hand-calculated score check and ranked examples; maintain consistent preprocessing and avoid unsupported synonym expansion.

## Session 33: Hybrid retrieval with reciprocal rank fusion
**CO6 | Production Search and Retrieval Systems**
**Problem:** Keyword search misses paraphrases, while vector search can overlook exact model numbers. Their raw scores are not directly comparable.
**Learning outcome:** Combine lexical and vector rankings with a transparent fusion rule.
**Lecture activity:** Trace RRF on two ranked lists; explain rank-based fusion, deduplication and candidate depth.
**Tutorial implementation:** Implement RRF over BM25 and vector candidates; compare lexical-only, vector-only and hybrid outputs on development queries.
**Acceptance check:** Merge two small ranked lists by hand, deduplicate product IDs, test ties and tune only on development queries. Freeze the selected setting.
**Deliverable:** Fusion arithmetic test and development-set quality table; freeze settings before held-out evaluation.

## Session 34: Reranking and caching
**CO6 | Production Search and Retrieval Systems**
**Problem:** Some fused candidates remain poorly ordered, and repeated identical requests waste work. Stale cached results may violate updated price or stock filters.
**Learning outcome:** Evaluate a second-stage reranker and cache correctness.
**Lecture activity:** Explain cross-encoder scoring, candidate limits and latency; compare query, document and fragment caching and invalidation.
**Tutorial implementation:** Use a provided reranker or supplied scores; add a query cache keyed by query, filters and index/model version; simulate catalogue changes.
**Acceptance check:** Compare fused versus reranked candidates and time the stage separately. Cache a request, update the catalogue, then confirm the old result cannot be served as current.
**Deliverable:** Quality/latency comparison and cache-invalidation tests; avoid comparing warm-cache timing with cold-cache timing unfairly.

## Session 35: Distributed retrieval and evaluation design
**CO6 | Production Search and Retrieval Systems**
**Problem:** A single index is a bottleneck, but splitting data risks incomplete or inconsistent results. The team needs valid quality evidence.
**Learning outcome:** Explain shard fan-out, replication and valid relevance evaluation.
**Lecture activity:** Trace partitioning, replica roles and result merging; derive MRR/NDCG and design a randomised A/B experiment with guardrails.
**Tutorial implementation:** Simulate local shards and a failed replica; implement metric checks and prepare held-out relevance judgments and an offline experiment report.
**Acceptance check:** Compare local shard merge with the unsharded reference; use consistent global BM25 statistics for comparability. Inject replica failure and calculate toy MRR/NDCG before held-out evaluation.
**Deliverable:** Shard correctness, metric toy examples and A/B design; simulated clicks are not evidence of real-user impact.

## Session 36: Integrated demonstration and engineering review
**CO6 | Production Search and Retrieval Systems**
**Problem:** The project has many modules; completion requires showing that they solve one coherent catalogue, search and analytics scenario.
**Learning outcome:** Defend the final system using correctness, relevance and performance evidence.
**Lecture activity:** Review production trade-offs and Indian marketplace applications; conduct demonstrations and individual design questions.
**Tutorial implementation:** Complete M6: run the frozen held-out benchmark, package reproducible commands and demonstrate catalogue updates, retrieval and live analytics.
**Acceptance check:** Import a duplicate, update stock, query an old version, run filtered hybrid search, replay events and show current analytics. Run frozen held-out comparisons and explain limitations.
**Deliverable:** Final system, six milestone reports, individual viva and limitations; compare baseline, lexical, vector, hybrid and reranked variants.
