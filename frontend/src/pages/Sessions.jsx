import { useEffect, useMemo, useState } from 'react';
import { runSession } from '../services/api';
import { SESSION_CATALOG, MAX_SESSION, MAX_CO } from '../data/sessionCatalog';

function compact(value, depth = 0) {
  if (Array.isArray(value)) return value.length > 25 ? [...value.slice(0, 25).map(x => compact(x, depth + 1)), `… ${value.length - 25} more items`] : value.map(x => compact(x, depth + 1));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, compact(v, depth + 1)]));
  return value;
}
export default function Sessions({ initialSession }) {
  const [selected, setSelected] = useState(initialSession || 1);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const current = useMemo(() => SESSION_CATALOG.find(x => x.session === selected) || SESSION_CATALOG[0], [selected]);
  async function execute(id = selected) {
    setSelected(id); setLoading(true); setError(''); setResult(null);
    try { setResult(await runSession(id)); }
    catch (e) { setError(e.message || 'Unable to run experiment'); }
    finally { setLoading(false); }
  }
  useEffect(() => { if (initialSession && initialSession <= MAX_SESSION) execute(initialSession); }, [initialSession]);
  const milestones = [1, 7, 13, 19, 25, 31].filter(n => n <= MAX_SESSION);
  return <>
    <div className="page-intro"><div><div className="eyebrow">ALGORITHM ENGINEERING · {MAX_CO}</div><h2>Project experiment workbench</h2><p>Execute the cumulative session experiments against the seeded synthetic catalogue.</p></div><span className="module-pill">SESSIONS 01—{String(MAX_SESSION).padStart(2, '0')}</span></div>
    <div className="milestone-strip">{milestones.map(n => { const s = SESSION_CATALOG.find(x => x.session === n); return <button key={n} className={selected >= n && selected < n + 6 ? 'milestone active' : 'milestone'} onClick={() => {setSelected(n);setResult(null);setError('');}}><b>{s.co}</b><span>{String(n).padStart(2,'0')}–{String(Math.min(n+5,MAX_SESSION)).padStart(2,'0')}</span></button>; })}</div>
    <div className="workbench-layout"><div className="session-list">{SESSION_CATALOG.map(s => <button key={s.session} className={`session-select ${selected===s.session?'chosen':''}`} onClick={()=>{setSelected(s.session);setResult(null);setError('');}}><span className="select-num">{String(s.session).padStart(2,'0')}</span><span className="select-copy"><b>{s.title}</b><small>{s.learning_outcome}</small></span><span className="select-chevron">›</span></button>)}</div>
      <section className="panel experiment-panel"><div className="experiment-head"><div><div className="eyebrow">SESSION {String(selected).padStart(2,'0')} · {current.co}</div><h3>{current.title}</h3><p>{current.module} · {current.learning_outcome}</p></div><button className="primary-btn run-btn" onClick={()=>execute(selected)} disabled={loading}>{loading?'Running…':'▶ Run experiment'}</button></div>
        <div className="experiment-body">{loading?<div className="loading-state">Executing the algorithm experiment…</div>:error?<div className="alert">{error}. Confirm that the API is connected and that MongoDB has been seeded.</div>:result?<><div className="result-callout"><b>Result</b><span>{result.title || current.title} · Session {String(result.session || selected).padStart(2,'0')}</span></div>{(result.note || result.explanation || result.recommendation) && <p className="result-note">{result.note || result.explanation || result.recommendation}</p>}<pre className="result-json">{JSON.stringify(compact(result), null, 2)}</pre></>:<div className="empty-experiment"><div className="empty-icon">⌘</div><h4>Ready to run Session {String(selected).padStart(2,'0')}</h4><p>{current.acceptance_check || current.learning_outcome}</p><button className="outline-btn" onClick={()=>execute(selected)}>Run experiment</button></div>}</div>
        <div className="experiment-foot"><span>DATA SOURCE <b>MongoDB · synthetic data</b></span><span>COURSE OUTCOME <b>{current.co}</b></span></div></section></div>
  </>;
}
