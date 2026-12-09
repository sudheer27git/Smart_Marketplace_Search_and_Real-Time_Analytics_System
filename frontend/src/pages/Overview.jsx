import { COURSE_META } from '../data/courseMeta';
import { useEffect, useState } from 'react';
import { getOverview, getRecentEvents } from '../services/api';
const money = n => `₹${Number(n || 0).toLocaleString('en-IN')}`;
export default function Overview({ onNavigate }) {
  const [data, setData] = useState(null); const [events, setEvents] = useState([]); const [error, setError] = useState('');
  useEffect(() => { Promise.all([getOverview(), getRecentEvents()]).then(([d,e]) => { setData(d); setEvents(e); }).catch(e => setError(e.message)); }, []);
  const sessions = [{n:1,t:'Computational models',d:'Establish a correct linear-search baseline.'},{n:2,t:'Hardware bottlenecks',d:'Compare contiguous and indirect traversal.'},{n:3,t:'Amortised event storage',d:'Explore dynamic-array growth and copy costs.'},{n:4,t:'Fingerprints',d:'Measure collision candidates and verify exactly.'},{n:5,t:'Profiling optimization',d:'Compare a baseline with a controlled variant.'},{n:6,t:'Model selection',d:'Evaluate scan and indexed lookup trade-offs.'}];
  return <>
    <div className="welcome-row"><div><div className="eyebrow">MONDAY, PROJECT WORKSPACE</div><h2>Marketplace intelligence, <em>at a glance.</em></h2><p>Explore the catalogue, inspect activity and run the available course algorithm experiments.</p></div><button className="primary-btn" onClick={() => onNavigate('sessions')}>Open course workbench <span>↗</span></button></div>
    {error && <div className="alert">Could not load live MongoDB data: {error}. Start MongoDB and run the seed command.</div>}
    <div className="stats-grid">
      <div className="stat-card"><div className="stat-head">TOTAL PRODUCTS <span className="stat-icon blue">▤</span></div><strong>{data?.totalProducts?.toLocaleString() ?? '—'}</strong><small><span className="positive">●</span> Seeded catalogue records</small></div>
      <div className="stat-card"><div className="stat-head">AVAILABLE STOCK <span className="stat-icon green">✓</span></div><strong>{data?.inStock?.toLocaleString() ?? '—'}</strong><small>Products with stock above zero</small></div>
      <div className="stat-card"><div className="stat-head">OUT OF STOCK <span className="stat-icon amber">⌁</span></div><strong>{data?.outOfStock?.toLocaleString() ?? '—'}</strong><small>Inventory requiring attention</small></div>
      <div className="stat-card"><div className="stat-head">TRACKED EVENTS <span className="stat-icon violet">◷</span></div><strong>{data?.totalEvents?.toLocaleString() ?? '—'}</strong><small>Anonymous synthetic event records</small></div>
    </div>
    <div className="section-heading"><div><div className="eyebrow">LEARNING MODULE</div><h3>Sessions 01–06 · CO1 foundation</h3></div><button className="text-btn" onClick={() => onNavigate('sessions')}>View all sessions →</button></div>
    <div className="session-grid">{sessions.map(s => <button className="session-tile" key={s.n} onClick={() => onNavigate('sessions', s.n)}><div className="tile-top"><span className="session-number">0{s.n}</span><span className="tile-arrow">↗</span></div><h4>{s.t}</h4><p>{s.d}</p><div className="tile-footer"><span>SESSION {s.n}</span><span>Run experiment →</span></div></button>)}</div>
    <div className="lower-grid"><section className="panel"><div className="panel-heading"><div><div className="eyebrow">CATALOGUE MIX</div><h3>Products by category</h3></div><span className="muted-tag">MongoDB aggregation</span></div>{data?.categories?.length ? data.categories.map(c => <div className="category-row" key={c.name}><span>{c.name}</span><div className="bar-track"><i style={{width:`${Math.max(3, c.count / data.totalProducts * 100)}%`}}/></div><b>{c.count}</b></div>) : <div className="empty-state">Category metrics appear after database seeding.</div>}</section>
    <section className="panel"><div className="panel-heading"><div><div className="eyebrow">RECENT ACTIVITY</div><h3>Event stream</h3></div><span className="live-tag"><i/> SAMPLE DATA</span></div>{events.length ? events.slice(0,6).map(e => <div className="event-row" key={e.event_id}><span className={`event-symbol ${e.event_type}`}>{e.event_type === 'view' ? '◉' : e.event_type === 'purchase' ? '₹' : '＋'}</span><div><b>{e.event_type.replace('_',' ')}</b><small>{e.product_id || 'Marketplace'} · {e.anonymous_user_id}</small></div><time>{new Date(e.timestamp).toLocaleDateString()}</time></div>) : <div className="empty-state">No event records found.</div>}</section></div>
  </>;
}
