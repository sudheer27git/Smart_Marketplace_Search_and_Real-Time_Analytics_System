import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Overview from './pages/Overview';
import Catalogue from './pages/Catalogue';
import Sessions from './pages/Sessions';
import Analytics from './pages/Analytics';
import { getHealth } from './services/api';
import { COURSE_META } from './data/courseMeta';
import './styles.css';
const pageMeta = { overview:['Overview','Marketplace performance and CO1 project activity'], catalogue:['Product catalogue','Search and inspect the synthetic product inventory'], sessions:[`${COURSE_META.maxCo} workbench`,`Execute algorithm engineering experiments for Sessions 1–${COURSE_META.maxSession}`], analytics:['Event analytics','Inspect anonymous events and inventory signals'] };
export default function App() {
  const [active,setActive]=useState('overview'); const [initialSession,setInitialSession]=useState(null); const [connected,setConnected]=useState(false);
  useEffect(()=>{getHealth().then(()=>setConnected(true)).catch(()=>setConnected(false)); const t=setInterval(()=>getHealth().then(()=>setConnected(true)).catch(()=>setConnected(false)),15000);return()=>clearInterval(t)},[]);
  function navigate(page,session=null){setActive(page);setInitialSession(session);}
  const [title,subtitle]=pageMeta[active];
  return <div className="app-shell"><Sidebar active={active} onNavigate={navigate}/><main className="main-area"><Topbar title={title} subtitle={subtitle} connected={connected}/><div className="content-area">{active==='overview'&&<Overview onNavigate={navigate}/>}{active==='catalogue'&&<Catalogue/>}{active==='sessions'&&<Sessions initialSession={initialSession}/>}{active==='analytics'&&<Analytics/>}</div><footer className="app-footer"><span>MARKETIQ <b>·</b> SMART MARKETPLACE SEARCH & REAL-TIME ANALYTICS</span><span>{COURSE_META.maxCo} · SESSIONS {COURSE_META.sessionRange} · ALGORITHM ENGINEERING FOR DATA SYSTEMS</span></footer></main></div>;
}
