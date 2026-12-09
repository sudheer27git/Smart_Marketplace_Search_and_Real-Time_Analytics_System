export default function Topbar({ title, subtitle, connected }) {
  return <header className="topbar"><div><div className="breadcrumb">PROJECTS <span>/</span> SMART MARKETPLACE <span>/</span> <b>{title.toUpperCase()}</b></div><h1>{title}</h1><p>{subtitle}</p></div><div className="top-actions"><div className={`connection ${connected ? 'online' : 'offline'}`}><i/>{connected ? 'API connected' : 'API offline'}</div><div className="top-avatar">SM</div></div></header>;
}
