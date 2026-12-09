import {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {evidencePack} from './evidence';
import {blankItem} from '../src/domain.ts';
import type {Receipt,Hit} from '../src/domain.ts';

async function request<T=any>(url:string,options?:RequestInit):Promise<T>{
  const res=await fetch(url,options);
  const value=await res.json();
  if(!res.ok)throw Error(value.error||'Request failed.');
  return value;
}
const post=(url:string,value:any={})=>request(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(value)});
const original=(id:string,page?:number|null)=>'/api/documents/'+id+'/original'+(page?'#page='+page:'');
function money(x:string,c:string){if(!x)return 'Unrecorded';try{return new Intl.NumberFormat('en-IN',{style:'currency',currency:c}).format(Number(x));}catch{return x+' '+c;}}
function Logo(){return <div className="logo"><i aria-hidden="true">▤</i>ContentsVault</div>;}
function ReceiptArt(){return <div className="paperstage" aria-hidden="true"><div className="underpaper"/><div className="paper"><span className="papericon">✳</span><h3>Northline Electronics</h3><div className="dashed"/><div className="paperline"><span>INVOICE</span><b>NL-1042</b></div><div className="paperline"><span>DATE</span><b>18 SEP 2026</b></div><div className="dashed"/><p>27-inch QHD display</p><p>Wireless keyboard</p><p>USB-C travel dock</p><div className="dashed"/><div className="paperline"><span>TOTAL</span><b>₹25,600.00</b></div><div className="barcode"/></div></div>;}
function Entry({cloud,onEnter}:{cloud:boolean;onEnter:()=>void}){
  const [mode,setMode]=useState('welcome'),[err,error]=useState(''),[busy,working]=useState(false);
  async function submit(path:string,body?:any){working(true);error('');try{await post('/api/'+path,body);onEnter();}catch(e){error((e as Error).message);}finally{working(false);}}
  return <div className="entry"><header><Logo/></header><main className="landing"><section><div className="eyebrow">Personal purchase archive</div><h1>Your proof of<br/><em>purchase.</em></h1><p className="intro">Keep the original bill, confirm the details, and find a purchase in your own words.</p>
  {mode==='welcome'?<div className="actions">{!cloud&&<button className="primary" disabled={busy} onClick={()=>submit('demo')}>{busy?'Opening…':'Explore sample vault'} ↗</button>}<button className={cloud?'primary':'secondary'} onClick={()=>setMode('register')}>Create vault</button><button className="link" onClick={()=>setMode('login')}>Sign in</button></div>:
  <form className="auth" onSubmit={e=>{e.preventDefault();submit(mode,Object.fromEntries(new FormData(e.currentTarget)));}}><h2>{mode==='register'?'Create your vault':'Sign in'}</h2><label>Email<input name="email" type="email" required autoComplete="email"/></label><label>Password<input name="password" type="password" minLength={10} required placeholder="At least 10 characters" autoComplete={mode==='register'?'new-password':'current-password'}/></label><div className="actions"><button className="primary" disabled={busy}>{busy?'Opening…':'Continue'}</button><button className="link" type="button" onClick={()=>{setMode('welcome');error('');}}>Back</button></div></form>}
  {err&&<p role="alert">{err}</p>}</section><ReceiptArt/></main></div>;
}
function Upload({onDone,onClose,cloud}:{onDone:(r:Receipt)=>void;onClose:()=>void;cloud:boolean}){
  const [file,setFile]=useState<File>(),[kind,setKind]=useState('invoice'),[err,error]=useState(''),[busy,working]=useState(false);
  async function upload(){if(!file)return;working(true);error('');try{if(file.size>8388608)throw Error('Choose a file under 8 MiB.');const params=new URLSearchParams({kind,name:file.name});const r=await request('/api/documents?'+params,{method:'POST',body:file});onDone(r);}catch(e){error((e as Error).message);}finally{working(false);}}
  return <section className="panel upload"><button className="link" disabled={busy} onClick={onClose}>← Archive</button><h2>Add a document</h2><p>{cloud?'Read one invoice or receipt, then check its fields before saving.':'The PDFs in the examples folder include sample transcriptions. Other files use locally installed PDF or OCR tools when available, or open for manual entry.'}</p><label>Document type<select value={kind} onChange={e=>setKind(e.target.value)}><option value="invoice">Invoice</option><option value="receipt">Receipt</option></select></label>
  <label className="filebox">Original file<input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={e=>setFile(e.target.files?.[0])}/><small>PDF, JPEG or PNG · Up to 8 MiB</small></label>{err&&<p role="alert">{err}</p>}<button className="primary" disabled={!file||busy} onClick={upload}>{busy?'Reading document…':'Read document →'}</button></section>;
}
function Editor({doc,onClose,onSave}:{doc:Receipt;onClose:()=>void;onSave:(r:Receipt)=>void}){
  const [d,set]=useState<Receipt>(()=>({...structuredClone(doc),items:doc.items.map((x,i)=>({...x,sourceIndex:x.sourceIndex===undefined?i:x.sourceIndex}))})),[err,error]=useState(''),[busy,working]=useState(false),[sel,select]=useState<number[]>(doc.items.map((_,i)=>i));
  const draft=doc.status==='draft';
  const field=(k:'merchant'|'number'|'date'|'currency',title:string)=> <label key={k}>{title}<input disabled={!draft} type={k==='date'?'date':'text'} value={d[k]} onChange={e=>set({...d,[k]:e.target.value})}/></label>;
  async function commit(){working(true);try{onSave(await post('/api/documents/'+d.id+'/confirm',d));}catch(e){error((e as Error).message);}finally{working(false);}}
  async function pack(){working(true);error('');try{
    const res=await fetch(original(d.id));if(!res.ok)throw Error('Original could not be downloaded.');
    const bytes=evidencePack(d,sel,new Uint8Array(await res.arrayBuffer()));
    const url=URL.createObjectURL(new Blob([new Uint8Array(bytes)],{type:'application/zip'})),a=document.createElement('a');a.href=url;a.download='ContentsVault-'+d.id.slice(0,8)+'.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  }catch(e){error((e as Error).message);}finally{working(false);}}
  return <><button className="link" onClick={onClose}>← All documents</button><div className="title"><div><div className="eyebrow">{draft?'Document review':'Confirmed purchase'}</div><h1>{d.merchant||'Untitled document'}</h1></div><span className={'badge '+d.status}>{d.status}</span></div>
  <div className="reviewgrid"><section className="panel source"><div className="split"><h2>Original</h2><a href={original(d.id)} target="_blank" rel="noreferrer">Open file ↗</a></div><small>{d.filename}</small>
  {d.mime==='application/pdf'?<iframe title="Original PDF" src={original(d.id)}/>:<img alt="Uploaded original receipt" src={original(d.id)}/>}<p className="tiny">{d.method}</p></section>
  <section className="panel"><h2>Purchase details</h2><div className="fields">{field('merchant','Merchant')}{field('number','Invoice number')}{field('date','Purchase date')}{field('currency','Currency code')}</div><h2>Items</h2>
  {d.items.map((it,i)=><div className="item" key={i}>{!draft&&<label className="check"><input type="checkbox" checked={sel.includes(i)} onChange={e=>select(e.target.checked?[...sel,i]:sel.filter(j=>j!==i))}/>Include in evidence pack</label>}
  <div className="fields">{(['name','quantity','amount','serial'] as const).map(k=><label key={k}>{({name:'Item description',quantity:'Quantity',amount:'Line amount',serial:'Serial number'})[k]}<input disabled={!draft} value={it[k]??''} placeholder="Unrecorded" type={k==='quantity'?'number':'text'} onChange={e=>set({...d,items:d.items.map((x,j)=>j===i?{...x,[k]:k==='quantity'?(e.target.value?Number(e.target.value):null):e.target.value}:x)})}/></label>)}</div>
  {draft&&d.items.length>1&&<button className="link" onClick={()=>set({...d,items:d.items.filter((_,j)=>j!==i)})}>Remove this line</button>}{it.evidence&&<details><summary>Source line{it.page?' · page '+it.page:''}</summary><blockquote>{it.evidence}</blockquote></details>}</div>)}
  {draft?<div className="actions"><button className="secondary" onClick={()=>set({...d,items:[...d.items,{...blankItem(),sourceIndex:null}]})}>+ Add item</button><button disabled={busy} className="primary" onClick={commit}>{busy?'Saving…':'Confirm purchase'}</button></div>:
  <><p className="tiny">The ZIP includes the selected item records and the complete original bill, including its other purchases.</p><button className="primary" disabled={!sel.length||busy} onClick={pack}>Download evidence pack ↓</button></>}
  {err&&<p role="alert">{err}</p>}</section></div></>;
}
type Answer={answer:string;mode:string;hits:Hit[]};
function Ask({onOpen}:{onOpen:(id:string)=>void}){
  const [q,setQ]=useState(''),[result,set]=useState<Answer>(),[busy,work]=useState(false),[err,error]=useState('');
  async function ask(question:string){setQ(question);work(true);error('');set(undefined);try{set(await post('/api/search',{q:question}));}catch(e){error((e as Error).message);}finally{work(false);}}
  return <><div className="eyebrow">Purchase retrieval</div><h1>Ask your vault</h1><p className="intro small">Find a confirmed purchase by description, merchant, or invoice number.</p><form className="query" onSubmit={e=>{e.preventDefault();ask(q);}}><input aria-label="Purchase question" value={q} maxLength={500} placeholder="Where is the bill for my desk screen?" onChange={e=>setQ(e.target.value)}/><button className="primary" disabled={busy||!q.trim()}>{busy?'Searching…':'Search ↗'}</button></form>
  <div className="chips">{['Find my headphones','Find invoice NL-1042'].map(s=><button disabled={busy} key={s} onClick={()=>ask(s)}>{s}</button>)}</div>
  {err&&<p role="alert">{err}</p>}{result&&<section className="panel results" aria-live="polite"><div className="eyebrow">{result.mode}</div><h2>{result.answer}</h2>{result.hits.map(h=><article key={h.key}><div><b>{h.name}</b><p>{h.merchant} · {h.number||'No invoice number'} · {money(h.amount,h.currency)}</p><small>{h.source||'Manually recorded item'}</small></div><div className="links"><a target="_blank" rel="noreferrer" href={original(h.receipt,h.page)}>Original{h.page?' · p. '+h.page:''} ↗</a><button className="link" onClick={()=>onOpen(h.receipt)}>View purchase</button></div></article>)}</section>}</>;
}
function Vault({cloud,onExit}:{cloud:boolean;onExit:()=>void}){
  const [docs,setDocs]=useState<Receipt[]>([]),[tab,show]=useState('archive'),[active,select]=useState(''),[filter,setFilter]=useState('All'),[err,error]=useState(''),[loaded,ready]=useState(false);
  async function load(){try{setDocs(await request('/api/documents'));ready(true);error('');}catch(e){error((e as Error).message);}}
  useEffect(()=>{load();},[]);
  function open(id:string){select(id);show('document');}
  function accept(r:Receipt){setDocs(prev=>[r,...prev.filter(x=>x.id!==r.id)]);open(r.id);}
  const doc=docs.find(x=>x.id===active),drafts=docs.filter(d=>d.status==='draft'),count=docs.length-drafts.length;
  return <div className="shell"><aside><Logo/><nav><button aria-current={tab!=='ask'?'page':undefined} onClick={()=>show('archive')}><span>▤</span>Document archive</button><button aria-current={tab==='ask'?'page':undefined} onClick={()=>show('ask')}><span>⌕</span>Ask your vault</button></nav><div className="sidefoot"><small>{cloud?'Cloud workspace':'Local workspace'}</small><button className="link" onClick={async()=>{try{await post('/api/logout');onExit();}catch(e){error((e as Error).message);}}}>Sign out ↗</button></div></aside>
  <main className="workspace">{err&&<p role="alert">{err} <button onClick={load}>Retry</button></p>}
  {tab==='upload'?<Upload cloud={cloud} onClose={()=>show('archive')} onDone={accept}/>:tab==='ask'?<Ask onOpen={open}/>:tab==='document'&&doc?<Editor key={doc.id+doc.version} doc={doc} onSave={accept} onClose={()=>show('archive')}/>:<>
  <div className="title"><div><div className="eyebrow">Purchase records</div><h1>Document archive</h1></div><button className="primary" onClick={()=>show('upload')}>+ Add document</button></div>
  <section className="stats">{[['Documents',docs.length],['Confirmed purchases',docs.filter(d=>d.status==='confirmed').reduce((s,d)=>s+d.items.length,0)],['Awaiting review',drafts.length]].map(([label,n])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</section>
  {drafts[0]&&<div className="pending"><div><div className="eyebrow">Ready for review</div><h2>{drafts[0].merchant||drafts[0].filename}</h2><p>Check the extracted fields against the original bill.</p></div><button className="secondary" onClick={()=>open(drafts[0].id)}>Review document →</button></div>}
  <div className="tabs">{['All','Confirmed','Draft'].map(t=><button key={t} aria-pressed={filter===t} onClick={()=>setFilter(t)}>{t} <small>{t==='All'?docs.length:t==='Draft'?drafts.length:count}</small></button>)}</div><div className="list">{docs.filter(r=>filter==='All'||r.status===filter.toLowerCase()).map(r=><button className="row" key={r.id} onClick={()=>open(r.id)}><span className="fileicon">▤</span><span className="docname"><b>{r.merchant||r.filename}</b><small>{r.number||r.filename} · {r.items.length} item{r.items.length===1?'':'s'}</small></span><span className="date">{r.date||'—'}</span><span className={'badge '+r.status}>{r.status}</span><span>↗</span></button>)}
  {!docs.some(r=>filter==='All'||r.status===filter.toLowerCase())&&<div className="empty">{!loaded?'Loading archive…':filter==='All'?'Add your first invoice to start your archive.':'No documents in this view.'}</div>}</div></>}</main></div>;
}
function App(){const [session,set]=useState<{cloud:boolean;signedIn:boolean}>(),[err,error]=useState('');useEffect(()=>{request('/api/session').then(set).catch(e=>error(e.message));},[]);if(!session)return <main className="panel">{err||'Opening ContentsVault…'}</main>;return session.signedIn?<Vault cloud={session.cloud} onExit={()=>set({...session,signedIn:false})}/>:<Entry cloud={session.cloud} onEnter={()=>set({...session,signedIn:true})}/>;}
createRoot(document.getElementById('root')!).render(<App/>);
