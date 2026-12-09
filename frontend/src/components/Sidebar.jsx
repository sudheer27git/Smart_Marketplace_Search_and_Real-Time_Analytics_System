import { COURSE_META } from '../data/courseMeta';
const items = [
  ['overview', '▦', 'Overview'], ['catalogue', '▤', 'Product catalogue'],
  ['sessions', '⌘', 'Course workbench'], ['analytics', '◷', 'Event analytics']
];
export default function Sidebar({ active, onNavigate }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark">M</div><div><strong>MarketIQ</strong><span>SMART MARKETPLACE</span></div></div>
    <div className="side-label">WORKSPACE</div>
    <nav>{items.map(([id, icon, label]) => <button key={id} className={`nav-item ${active === id ? 'active' : ''}`} onClick={() => onNavigate(id)}><span className="nav-icon">{icon}</span>{label}{active === id && <i />}</button>)}</nav>
    <div className="sidebar-bottom"><div className="co-card"><span className="co-dot"/> COURSE MODULE <b>{COURSE_META.maxCo} · S1–S{COURSE_META.maxSession}</b><p>Algorithm Engineering<br/>for Data Systems</p></div><div className="user-row"><div className="avatar">SM</div><div><b>Student Workspace</b><span>Project environment</span></div><span className="more">···</span></div></div>
  </aside>;
}
