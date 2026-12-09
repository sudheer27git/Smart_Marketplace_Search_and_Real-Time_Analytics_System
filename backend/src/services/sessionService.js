import { runAdvancedSession } from '../algorithm-labs/advancedService.js';
import Product from '../models/Product.js';
import Event from '../models/Event.js';
import { linearSearch, oracle, modelRow, measure, DoublingArray, fingerprintAnalysis, profileComparison } from '../utils/algorithms.js';

async function products(limit = 1000) { return Product.find().sort({ id: 1 }).limit(limit).lean(); }

export async function runSession(sessionId) {
  const all = await products(1000);
  const requested = Number(sessionId);
  if (requested > 6) {
    const eventDocs = await Event.find().sort({ timestamp: 1 }).lean();
    return runAdvancedSession(requested, all, eventDocs);
  }
  switch (requested) {
    case 1: {
      const sizes = [20, 100, 1000];
      const rows = sizes.map(n => { const sample = all.slice(0, n); const result = linearSearch(sample); const expected = oracle(sample); return { ...modelRow(n), matches: result.ids.length, operations: result.operations, correctness: JSON.stringify([...result.ids].sort()) === JSON.stringify(expected), matchedIds: result.ids }; });
      return { session: 1, title: 'Computational models and baseline', query: 'In-stock Laptop with price below ₹60,000', rows, explanation: 'Linear scan performs one predicate check per record. Block reads and work/span are teaching-model estimates, not measured hardware counters.' };
    }
    case 2: {
      const contiguous = () => all.filter(p => p.category === 'Laptop' && p.price_inr < 60000 && p.stock > 0).map(p => p.id);
      const indices = all.map((_, i) => i);
      const indirect = () => indices.filter(i => all[i].category === 'Laptop' && all[i].price_inr < 60000 && all[i].stock > 0).map(i => all[i].id);
      return { session: 2, title: 'Hardware bottlenecks', contiguous: measure(contiguous), indirect: measure(indirect), correctness: JSON.stringify(contiguous().sort()) === JSON.stringify(indirect().sort()), datasetSize: all.length, discussion: ['Contiguous traversal generally improves spatial locality.', 'Pointer chasing or indirect access can increase cache misses.', 'Branch prediction and SIMD depend on data layout and compiler/runtime.', 'NUMA and GPU host/device transfer costs require platform-specific profiling.'], warning: 'JavaScript timings are a runtime proxy; they do not directly measure cache misses, SIMD, NUMA or GPU transfers.' };
    }
    case 3: {
      const array = new DoublingArray(); for (let i = 0; i < 33; i++) array.append(`E${i + 1}`);
      return { session: 3, title: 'Amortised event storage', size: array.size, capacity: array.data.length, totalCopies: array.copies, selectedHistory: array.history.filter(x => [1, 2, 3, 5, 9, 17, 33].includes(x.size)), history: array.history, explanation: 'Doubling capacity yields O(1) amortised append; an individual resize still copies existing elements.' };
    }
    case 4: {
      const widths = [2, 4, 8, 16].map(bits => { const r = fingerprintAnalysis(all, bits); return { bits, candidateBucketCount: r.candidateBuckets.length, candidateRecordCount: r.collisionCandidateCount, exactVerifiedPairs: r.verifiedPairs.length, sampleCandidateBucket: r.candidateBuckets[0]?.slice(0, 4) || [] }; });
      return { session: 4, title: 'Expected complexity and fingerprints', widths, safetyRule: 'A fingerprint match creates a candidate only. Always compare the original description before declaring equality.', explanation: 'Smaller fingerprints create more collisions. Exact verification preserves correctness.' };
    }
    case 5: {
      return { session: 5, title: 'Profiling-driven optimization', datasetSize: all.length, ...profileComparison(all), correctness: 'The baseline and controlled variant are checked for identical result IDs.' };
    }
    case 6: {
      const sizes = [20, 100, 1000].map(n => {
        const sample = all.slice(0, n); const index = new Map(sample.map(p => [p.id, p]));
        const scan = measure(() => linearSearch(sample));
        const ids = sample.slice(0, Math.min(n, 100)).map(p => p.id);
        const batchedLookup = measure(() => ids.map(id => index.get(id)));
        return { n, scan, batchedIdLookup: batchedLookup, indexEntries: index.size, queryCount: ids.length };
      });
      return { session: 6, title: 'Model selection and M1 review', rows: sizes, decision: 'Use a scan for small catalogues and low query volume; use an ID hash index for exact ID lookup. A hash lookup is not a multi-attribute search index. For category/price/stock search, use a compound database index and validate with workload measurements.', limitations: ['Index memory and write-maintenance costs matter.', 'The best crossover depends on catalogue size and query/update workload.', 'The benchmark is local to this Node.js runtime and dataset.'] };
    }
    default: throw Object.assign(new Error('Session must be between 1 and 6.'), { status: 404 });
  }
}

export async function getDashboard() {
  const [totalProducts, inStock, categories, events, eventTypes] = await Promise.all([
    Product.countDocuments(), Product.countDocuments({ stock: { $gt: 0 } }),
    Product.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }, { $sort: { count: -1 } }]),
    Event.countDocuments(),
    Event.aggregate([{ $group: { _id: '$event_type', count: { $sum: 1 } } }, { $sort: { count: -1 } }])
  ]);
  return { totalProducts, inStock, outOfStock: totalProducts - inStock, categories: categories.map(x => ({ name: x._id, count: x.count })), totalEvents: events, eventTypes: eventTypes.map(x => ({ name: x._id, count: x.count })) };
}
