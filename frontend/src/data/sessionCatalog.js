export const SESSION_CATALOG = [
  {
    "session": 1,
    "title": "Computational models and project baseline",
    "co": "CO1",
    "module": "Algorithm Engineering and Hardware Aware Analysis",
    "learning_outcome": "Compare operation counts, block transfers and parallel work/span for catalogue search.",
    "acceptance_check": "Trace a scan by hand, then run it at three sizes. Compare returned IDs with a manually checked list; state assumptions for sequential, block and parallel costs."
  },
  {
    "session": 2,
    "title": "Hardware performance bottlenecks",
    "co": "CO1",
    "module": "Algorithm Engineering and Hardware Aware Analysis",
    "learning_outcome": "Relate catalogue-processing performance to memory layout and hardware limits.",
    "acceptance_check": "Predict and measure sequential versus scattered access. Explain branch- heavy versus branch-light filtering and SIMD suitability; trace NUMA locality and host/device transfer costs."
  },
  {
    "session": 3,
    "title": "Amortised analysis of growing event storage",
    "co": "CO1",
    "module": "Algorithm Engineering and Hardware Aware Analysis",
    "learning_outcome": "Derive amortised append cost with accounting and potential methods.",
    "acceptance_check": "For capacities 1, 2, 4 and 8, record copies after each append. Derive a linear total-copy bound and show one expensive operation alongside a constant amortised cost."
  },
  {
    "session": 4,
    "title": "Expected complexity and fingerprints",
    "co": "CO1",
    "module": "Algorithm Engineering and Hardware Aware Analysis",
    "learning_outcome": "Analyse a randomised catalogue lookup with explicit collision assumptions.",
    "acceptance_check": "Use a deliberately tiny fingerprint space to force a collision. Confirm unequal strings are not merged; compare candidate checks with naive pairwise comparisons."
  },
  {
    "session": 5,
    "title": "Profiling driven optimisation",
    "co": "CO1",
    "module": "Algorithm Engineering and Hardware Aware Analysis",
    "learning_outcome": "Use measurements to select and validate an optimisation.",
    "acceptance_check": "Collect a reproducible profile, change one factor, rerun correctness checks and compare repeated trials. Do not optimise against unrelated data."
  },
  {
    "session": 6,
    "title": "Choosing a computational model",
    "co": "CO1",
    "module": "Algorithm Engineering and Hardware Aware Analysis",
    "learning_outcome": "Defend an algorithm choice under workload and resource constraints.",
    "acceptance_check": "Present M1 on small/large catalogues and batched requests. Explain where a scan remains appropriate and where an index or parallel design is justified."
  },
  {
    "session": 7,
    "title": "Range queries and lazy updates",
    "co": "CO2",
    "module": "Advanced Data Structures",
    "learning_outcome": "Implement range aggregates and distinguish Fenwick and lazy segment-tree workloads.",
    "acceptance_check": "Implement point update/range sum and guided lazy range add/range sum. Test single-element, full-range and overlapping updates against an array."
  },
  {
    "session": 8,
    "title": "Persistent catalogue snapshots",
    "co": "CO2",
    "module": "Advanced Data Structures",
    "learning_outcome": "Query historical states without corrupting earlier versions.",
    "acceptance_check": "Create versions V0, V1 and V2. Query V0 after both updates; compare with full copying. Trace fat-node access and explain the chosen persistence semantics."
  },
  {
    "session": 9,
    "title": "Suffix arrays and longest common prefixes",
    "co": "CO2",
    "module": "Advanced Data Structures",
    "learning_outcome": "Use suffix order and LCP to answer description substring queries.",
    "acceptance_check": "Build a tiny suffix array/LCP by hand; trace DC3 sample sorting, rank naming and merging. Test an absent substring and one spanning a separator."
  },
  {
    "session": 10,
    "title": "Suffix automata for description text",
    "co": "CO2",
    "module": "Advanced Data Structures",
    "learning_outcome": "Trace and use a suffix automaton for substring membership.",
    "acceptance_check": "Trace a clone on a short repeated string, then compare guided automaton queries with L9 results. Handle multi-document mapping explicitly or use per-document automata for the fixture."
  },
  {
    "session": 11,
    "title": "Category tree queries and dynamic forests",
    "co": "CO2",
    "module": "Advanced Data Structures",
    "learning_outcome": "Select a tree technique for fixed and changing catalogue relationships.",
    "acceptance_check": "Verify HLD against naive paths. Trace a legal cut/link with supplied link-cut code and reject a cycle-producing move; note that a static decomposition needs rebuilding."
  },
  {
    "session": 12,
    "title": "Offline query processing and exact service review",
    "co": "CO2",
    "module": "Advanced Data Structures",
    "learning_outcome": "Compare online and offline approaches for catalogue analytics.",
    "acceptance_check": "Count distinct product IDs in fixed event intervals; compare Mo movement counts and naive results. Run a sorted-block count query and a square-root block trace."
  },
  {
    "session": 13,
    "title": "Bloom filters for catalogue membership",
    "co": "CO3",
    "module": "Probabilistic Data Structures",
    "learning_outcome": "Design a membership prefilter with quantified false-positive risk.",
    "acceptance_check": "Build and size a basic Bloom filter. Measure false positives; trace scalable growth, counting deletion and cuckoo relocation/deletion. Show why untracked ordinary Bloom deletion is unsafe."
  },
  {
    "session": 14,
    "title": "HyperLogLog for unique visitors",
    "co": "CO3",
    "module": "Probabilistic Data Structures",
    "learning_outcome": "Estimate distinct users and explain the accuracy–memory trade-off.",
    "acceptance_check": "Replay repeat and distinct IDs, compare with an exact set over several seeds, and test tiny-cardinality handling in the supplied implementation."
  },
  {
    "session": 15,
    "title": "Count Min Sketch for query frequency",
    "co": "CO3",
    "module": "Probabilistic Data Structures",
    "learning_outcome": "Estimate query counts and explain one-sided error for nonnegative updates.",
    "acceptance_check": "Choose width/depth from a declared epsilon and delta, update a skewed stream, and compare query estimates with exact counts; include a rare collided query."
  },
  {
    "session": 16,
    "title": "Latency percentiles with t digest",
    "co": "CO3",
    "module": "Probabilistic Data Structures",
    "learning_outcome": "Estimate tail latency and distinguish empirical accuracy from formal bounds.",
    "acceptance_check": "Insert known latency values and compare p50/p95/p99 with exact quantiles. Vary compression and report value/rank error with the chosen exact quantile convention."
  },
  {
    "session": 17,
    "title": "Duplicate listings and locality sensitive hashing",
    "co": "CO3",
    "module": "Probabilistic Data Structures",
    "learning_outcome": "Compare set similarity and fingerprint similarity for duplicate candidates.",
    "acceptance_check": "Create labelled edited pairs, choose shingles and thresholds, and compare candidate precision/recall with exact set similarity. Never equate SimHash distance with Jaccard directly."
  },
  {
    "session": 18,
    "title": "Heavy hitters and approximation review",
    "co": "CO3",
    "module": "Probabilistic Data Structures",
    "learning_outcome": "Select a bounded-memory summary with appropriate guarantees.",
    "acceptance_check": "Trace counter decrements/replacements, compare retained candidates with an exact frequency ranking and explain threshold guarantees and possible ordering errors."
  },
  {
    "session": 19,
    "title": "Dimensionality and exact vector retrieval",
    "co": "CO4",
    "module": "Vector Search and High Dimensional Similarity",
    "learning_outcome": "Establish an exact similarity-search reference and explain dimensionality effects.",
    "acceptance_check": "Load fixed vectors, calculate a tiny exact top-k manually, then benchmark exhaustive retrieval at multiple sizes/dimensions. Keep filters consistent."
  },
  {
    "session": 20,
    "title": "Distance metrics and projection hashing",
    "co": "CO4",
    "module": "Vector Search and High Dimensional Similarity",
    "learning_outcome": "Choose distance measures and matching LSH families.",
    "acceptance_check": "Compute all five measures on suitable toy representations. Normalise text vectors where needed; compare a random-hyperplane and a p-stable hashing trace."
  },
  {
    "session": 21,
    "title": "KD trees and ball trees",
    "co": "CO4",
    "module": "Vector Search and High Dimensional Similarity",
    "learning_outcome": "Measure the limits of tree-based nearest-neighbour search.",
    "acceptance_check": "Use the same vectors and k for tree/scan runs; verify exact neighbours where exact queries are used and record nodes or candidates examined."
  },
  {
    "session": 22,
    "title": "Graph indexes and disk based ANN",
    "co": "CO4",
    "module": "Vector Search and High Dimensional Similarity",
    "learning_outcome": "Explain graph navigation and tune a graph index against exact neighbours.",
    "acceptance_check": "Tune HNSW search effort, trace NSG candidate navigation, and inspect a supplied DiskANN disk-read experiment. Label what was executed versus demonstrated."
  },
  {
    "session": 23,
    "title": "Inverted files and vector quantization",
    "co": "CO4",
    "module": "Vector Search and High Dimensional Similarity",
    "learning_outcome": "Evaluate compressed vector indexing and its approximation losses.",
    "acceptance_check": "Train the quantizer on permitted training vectors, sweep probes/code size and calculate toy reconstruction errors. Compare OPQ/residual traces against PQ."
  },
  {
    "session": 24,
    "title": "Vector service integration and trade offs",
    "co": "CO4",
    "module": "Vector Search and High Dimensional Similarity",
    "learning_outcome": "Select a vector index and integrate it with structured filters.",
    "acceptance_check": "Demonstrate prefilter versus postfilter with restrictive price/category filters; select a measured configuration and specify how lexical candidates will later be fused."
  },
  {
    "session": 25,
    "title": "Streaming model and bounded state",
    "co": "CO5",
    "module": "Streaming and Online Algorithms",
    "learning_outcome": "Process an event stream in one pass with bounded analytics state.",
    "acceptance_check": "Replay progressively longer streams through the M3 summaries without retaining raw events in the processor; measure state and separate disk logs from analytics memory."
  },
  {
    "session": 26,
    "title": "Sliding windows and reservoir sampling",
    "co": "CO5",
    "module": "Streaming and Online Algorithms",
    "learning_outcome": "Implement recent-activity aggregation and an unbiased fixed-size sample.",
    "acceptance_check": "Test events exactly at the chosen window boundary. Implement reservoir replacement and verify near-equal inclusion across many seeded runs; label its time scope."
  },
  {
    "session": 27,
    "title": "Distinct counting in continuous streams",
    "co": "CO5",
    "module": "Streaming and Online Algorithms",
    "learning_outcome": "Compare streaming distinct estimates and valid sketch merging.",
    "acceptance_check": "Compare FM/HLL to exact distinct sets, merge overlapping-user partitions and test bucket expiry. Report the approximation caused by partial boundary buckets."
  },
  {
    "session": 28,
    "title": "Frequency summaries joins and set operations",
    "co": "CO5",
    "module": "Streaming and Online Algorithms",
    "learning_outcome": "Use sketches for streaming frequency and explain limits of composition.",
    "acceptance_check": "Compare a small exact join-size calculation with a supplied sketch estimator; estimate set overlap with documented assumptions and report error. Do not subtract HLL registers."
  },
  {
    "session": 29,
    "title": "Online decisions and concept drift",
    "co": "CO5",
    "module": "Streaming and Online Algorithms",
    "learning_outcome": "Analyse an online cache decision and detect a simulated demand change.",
    "acceptance_check": "Trace a small paging sequence for LRU and offline optimum; then introduce a planted demand shift and vary alarm thresholds. Separate competitive bounds from measured hit rate."
  },
  {
    "session": 30,
    "title": "Real time pipeline integration",
    "co": "CO5",
    "module": "Streaming and Online Algorithms",
    "learning_outcome": "Integrate bounded-memory analytics and evaluate overload behaviour.",
    "acceptance_check": "Connect summaries and windows, replay a burst and a distribution shift, inject duplicates/late events and check the declared policies against a small exact reference."
  },
  {
    "session": 31,
    "title": "Inverted index and posting lists",
    "co": "CO6",
    "module": "Production Search and Retrieval Systems",
    "learning_outcome": "Build an exact keyword index with efficient posting operations.",
    "acceptance_check": "Build postings, verify AND-query IDs against scans, encode/decode gaps and test skip-pointer traversal. Record index size and build time."
  },
  {
    "session": 32,
    "title": "BM25 and query processing",
    "co": "CO6",
    "module": "Production Search and Retrieval Systems",
    "learning_outcome": "Rank products by lexical evidence and preserve query constraints.",
    "acceptance_check": "Work one score manually; compare tokenizer, stemming, lemmatization and controlled synonyms on known examples. Preserve filters separately from text ranking."
  },
  {
    "session": 33,
    "title": "Hybrid retrieval with reciprocal rank fusion",
    "co": "CO6",
    "module": "Production Search and Retrieval Systems",
    "learning_outcome": "Combine lexical and vector rankings with a transparent fusion rule.",
    "acceptance_check": "Merge two small ranked lists by hand, deduplicate product IDs, test ties and tune only on development queries. Freeze the selected setting."
  },
  {
    "session": 34,
    "title": "Reranking and caching",
    "co": "CO6",
    "module": "Production Search and Retrieval Systems",
    "learning_outcome": "Evaluate a second-stage reranker and cache correctness.",
    "acceptance_check": "Compare fused versus reranked candidates and time the stage separately. Cache a request, update the catalogue, then confirm the old result cannot be served as current."
  },
  {
    "session": 35,
    "title": "Distributed retrieval and evaluation design",
    "co": "CO6",
    "module": "Production Search and Retrieval Systems",
    "learning_outcome": "Explain shard fan-out, replication and valid relevance evaluation.",
    "acceptance_check": "Compare local shard merge with the unsharded reference; use consistent global BM25 statistics for comparability. Inject replica failure and calculate toy MRR/NDCG before held-out evaluation."
  },
  {
    "session": 36,
    "title": "Integrated demonstration and engineering review",
    "co": "CO6",
    "module": "Production Search and Retrieval Systems",
    "learning_outcome": "Defend the final system using correctness, relevance and performance evidence.",
    "acceptance_check": "Import a duplicate, update stock, query an old version, run filtered hybrid search, replay events and show current analytics. Run frozen held-out comparisons and explain limitations."
  }
];
export const MAX_SESSION = 36;
export const MAX_CO = "CO1 + CO2 + CO3 + CO4 + CO5 + CO6";
