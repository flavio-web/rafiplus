import {useEffect,useRef,useState,type ReactNode} from 'react';
import {Search,ChevronRight,ChevronLeft,ArrowUpDown,Mic,MicOff,Camera,Trash2,Inbox,Copy,X,Upload,RotateCcw,Check} from 'lucide-react';
import {QRCodeSVG} from 'qrcode.react';
import {toast} from 'sonner';
import {Dialog,DialogContent,DialogTitle} from '@/components/ui/dialog';
import {Sheet,SheetContent,SheetTitle} from '@/components/ui/sheet';

export function downloadFile(name:string,content:string,mime:string){const url=URL.createObjectURL(new Blob([content],{type:mime}));const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30_000);}
/** CSV con BOM y punto y coma: Excel en español lo abre directamente en columnas. */
export function exportCsv(name:string,headers:string[],rows:(string|number)[][]){const esc=(v:string|number)=>`"${String(v).replace(/"/g,'""')}"`;downloadFile(name,'\uFEFF'+[headers,...rows].map(r=>r.map(esc).join(';')).join('\r\n'),'text/csv;charset=utf-8');toast.success('Archivo descargado. Ábrelo con Excel.');}
export async function copyText(text:string,done='Enlace copiado'){try{await navigator.clipboard.writeText(text);toast.success(done);}catch{toast.info(text);}}

export function Modal({open,onClose,title,children,wide=false}:{open:boolean;onClose:()=>void;title:string;children:ReactNode;wide?:boolean}){return <Dialog open={open} onOpenChange={o=>{if(!o)onClose();}}><DialogContent aria-describedby={undefined} className={`max-h-[92vh] overflow-y-auto ${wide?'max-w-3xl':'max-w-lg'}`}><DialogTitle>{title}</DialogTitle>{children}</DialogContent></Dialog>;}
export function Drawer({open,onClose,title,children}:{open:boolean;onClose:()=>void;title:string;children:ReactNode}){return <Sheet open={open} onOpenChange={o=>{if(!o)onClose();}}><SheetContent aria-describedby={undefined} className="drawer-content"><SheetTitle>{title}</SheetTitle>{children}</SheetContent></Sheet>;}
export function ConfirmDialog({open,onClose,onConfirm,title,text,confirmLabel='Confirmar'}:{open:boolean;onClose:()=>void;onConfirm:()=>void;title:string;text:string;confirmLabel?:string}){return <Modal open={open} onClose={onClose} title={title}><p className="text-muted-foreground text-sm">{text}</p><div className="flex justify-end gap-2"><button className="button-outline" onClick={onClose}>Cancelar</button><button className="button-primary" onClick={()=>{onConfirm();onClose();}}>{confirmLabel}</button></div></Modal>;}
export function EmptyState({title,text,children}:{title:string;text?:string;children?:ReactNode}){return <div className="empty-state"><span><Inbox size={26}/></span><h3>{title}</h3>{text&&<p>{text}</p>}{children}</div>;}
export function TabBar({tabs,value,onChange,label}:{tabs:string[];value:string;onChange:(t:string)=>void;label:string}){return <div className="settings-tabs" role="tablist" aria-label={label}>{tabs.map(t=><button key={t} role="tab" aria-selected={value===t} className={value===t?'active':''} onClick={()=>onChange(t)}>{t}</button>)}</div>;}
export function Chip({children,tone='neutral'}:{children:ReactNode;tone?:'neutral'|'primary'|'warning'|'danger'|'info'|'success'}){return <span className={`chip chip-${tone}`}>{children}</span>;}
export interface TimelineItem {title:string;meta:string;text?:string;current?:boolean}
export function Timeline({items}:{items:TimelineItem[]}){return <ol className="timeline">{items.map((e,i)=><li key={`${e.title}-${i}`} className={e.current?'current':''}><i/><div><strong>{e.title}</strong><small>{e.meta}</small>{e.text&&<p>{e.text}</p>}</div></li>)}</ol>;}
export function Info({label,children}:{label:string;children:ReactNode}){return <div className="info"><small>{label}</small><strong>{children}</strong></div>;}

export interface Column<T>{header:string;cell:(row:T)=>ReactNode;sort?:(row:T)=>string|number;align?:'right'}
export interface TableFilter<T>{label:string;get:(row:T)=>string}
export function DataTable<T>({rows,columns,rowKey,searchText,filters=[],pageSize=8,onRow,rowLabel,emptyTitle='No encontramos registros',emptyText='Prueba con otra búsqueda o quita los filtros.',toolbar,searchPlaceholder='Buscar…'}:{rows:T[];columns:Column<T>[];rowKey:(row:T)=>string;searchText:(row:T)=>string;filters?:TableFilter<T>[];pageSize?:number;onRow?:(row:T)=>void;rowLabel?:(row:T)=>string;emptyTitle?:string;emptyText?:string;toolbar?:ReactNode;searchPlaceholder?:string}){
 const [q,setQ]=useState('');const [page,setPage]=useState(0);const [sort,setSort]=useState<{index:number;dir:1|-1}|null>(null);const [active,setActive]=useState<Record<string,string>>({});
 const filtered=rows.filter(r=>(!q||searchText(r).toLowerCase().includes(q.toLowerCase()))&&filters.every(f=>{const val=active[f.label];return !val||f.get(r)===val;}));
 const by=sort?columns[sort.index]?.sort:undefined;
 const sorted=by&&sort?[...filtered].sort((a,b)=>{const x=by(a),y=by(b);return (x<y?-1:x>y?1:0)*sort.dir;}):filtered;
 const pages=Math.max(1,Math.ceil(sorted.length/pageSize));const current=Math.min(page,pages-1);const visible=sorted.slice(current*pageSize,(current+1)*pageSize);
 return <section className="panel data-panel">
  <div className="data-toolbar"><label className="search-box"><Search size={16}/><input aria-label={searchPlaceholder} placeholder={searchPlaceholder} value={q} onChange={e=>{setQ(e.target.value);setPage(0);}}/>{q&&<button aria-label="Limpiar búsqueda" onClick={()=>setQ('')}><X size={14}/></button>}</label>
   {filters.map(f=><label key={f.label} className="filter-button"><span className="sr-only">{f.label}</span><select aria-label={f.label} value={active[f.label]??''} onChange={e=>{setActive({...active,[f.label]:e.target.value});setPage(0);}}><option value="">{f.label}: todos</option>{[...new Set(rows.map(f.get))].sort().map(o=><option key={o} value={o}>{o}</option>)}</select></label>)}
   {toolbar&&<div className="data-toolbar-actions">{toolbar}</div>}</div>
  {visible.length===0?<EmptyState title={emptyTitle} text={emptyText}/>:<div className="table-wrap"><table className="data-table"><thead><tr>{columns.map((c,i)=><th key={c.header} className={c.align==='right'?'text-right':''} aria-sort={sort?.index===i?(sort.dir===1?'ascending':'descending'):'none'}>{c.sort?<button className="sort-button" onClick={()=>setSort(sort?.index===i?{index:i,dir:sort.dir===1?-1:1}:{index:i,dir:1})}>{c.header}<ArrowUpDown size={11}/></button>:c.header}</th>)}{onRow&&<th><span className="sr-only">Acciones</span></th>}</tr></thead>
   <tbody>{visible.map(r=><tr key={rowKey(r)}>{columns.map(c=><td key={c.header} data-label={c.header} className={c.align==='right'?'text-right':''}>{c.cell(r)}</td>)}{onRow&&<td className="row-action"><button className="icon-button" aria-label={`Ver detalle de ${rowLabel?rowLabel(r):rowKey(r)}`} onClick={()=>onRow(r)}><ChevronRight size={17}/></button></td>}</tr>)}</tbody></table></div>}
  <div className="table-footer"><span>{sorted.length===0?'Sin registros':`Mostrando ${current*pageSize+1}–${current*pageSize+visible.length} de ${sorted.length}`}</span><span className="pager"><button className="icon-button" aria-label="Página anterior" disabled={current===0} onClick={()=>setPage(current-1)}><ChevronLeft size={16}/></button>Página {current+1} de {pages}<button className="icon-button" aria-label="Página siguiente" disabled={current>=pages-1} onClick={()=>setPage(current+1)}><ChevronRight size={16}/></button></span></div>
 </section>;
}

interface SpeechRec {lang:string;continuous:boolean;interimResults:boolean;onresult:((e:{resultIndex:number;results:ArrayLike<ArrayLike<{transcript:string}>&{isFinal:boolean}>})=>void)|null;onend:(()=>void)|null;onerror:(()=>void)|null;start:()=>void;stop:()=>void}
export function VoiceTextarea({label,value,onChange,placeholder,rows=4}:{label:string;value:string;onChange:(v:string)=>void;placeholder?:string;rows?:number}){
 const [listening,setListening]=useState(false);const rec=useRef<SpeechRec|null>(null);const latest=useRef(value);latest.current=value;
 useEffect(()=>()=>rec.current?.stop(),[]);
 const toggle=()=>{
  if(listening){rec.current?.stop();return;}
  const w=window as unknown as Record<string,(new()=>SpeechRec)|undefined>;const Ctor=w['SpeechRecognition']??w['webkitSpeechRecognition'];
  if(!Ctor){toast.info('Tu navegador no permite dictado por voz. Puedes escribir el texto.');return;}
  const r=new Ctor();r.lang='es-EC';r.continuous=true;r.interimResults=false;
  r.onresult=e=>{let text='';for(let i=e.resultIndex;i<e.results.length;i++){const res=e.results[i];if(res?.isFinal)text+=res[0]?.transcript??'';}if(text)onChange(`${latest.current} ${text}`.trim());};
  r.onend=()=>setListening(false);r.onerror=()=>{setListening(false);toast.error('No pudimos usar el micrófono. Revisa el permiso del navegador.');};
  rec.current=r;r.start();setListening(true);
 };
 return <div className="voice-field"><label className="field-label">{label}<textarea rows={rows} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder}/></label><button type="button" className={`mic-button ${listening?'listening':''}`} aria-pressed={listening} onClick={toggle}>{listening?<MicOff size={16}/>:<Mic size={16}/>}{listening?'Detener dictado':'Dictar por voz'}</button>{listening&&<span className="mic-status" role="status"><i/>Escuchando… habla con normalidad</span>}</div>;
}

/** Cámara en vivo: toma un cuadro, lo muestra para revisar y lo entrega como archivo de imagen. */
export function CameraCapture({title,onClose,onUse}:{title:string;onClose:()=>void;onUse:(file:File)=>void}){
 const video=useRef<HTMLVideoElement>(null);const [state,setState]=useState<'starting'|'live'|'error'>('starting');const [shot,setShot]=useState<{url:string;file:File}|null>(null);
 useEffect(()=>{let stream:MediaStream|null=null;let cancelled=false;
  (async()=>{try{if(!navigator.mediaDevices?.getUserMedia)throw new Error('Cámara no disponible');stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});if(cancelled){stream.getTracks().forEach(t=>t.stop());return;}const el=video.current;if(!el)return;el.srcObject=stream;await el.play();setState('live');}catch{if(!cancelled)setState('error');}})();
  return()=>{cancelled=true;stream?.getTracks().forEach(t=>t.stop());};},[]);
 useEffect(()=>()=>{if(shot)URL.revokeObjectURL(shot.url);},[shot]);
 const capture=()=>{const el=video.current;if(!el||!el.videoWidth)return;const c=document.createElement('canvas');c.width=el.videoWidth;c.height=el.videoHeight;c.getContext('2d')?.drawImage(el,0,0);c.toBlob(blob=>{if(!blob)return;const file=new File([blob],`foto-${Date.now()}.jpg`,{type:'image/jpeg'});setShot({url:URL.createObjectURL(file),file});},'image/jpeg',0.9);};
 return <Modal open onClose={onClose} title={title}><div className="camera-view">
  <video ref={video} muted playsInline aria-label="Vista de la cámara" hidden={!!shot||state==='error'}/>
  {shot&&<img src={shot.url} alt="Foto tomada"/>}
  {state==='error'&&<div className="camera-error" role="alert"><Camera size={24}/><strong>No pudimos usar la cámara</strong><span>Revisa el permiso de cámara del navegador o usa «Subir» para elegir una foto del dispositivo.</span></div>}
  <p role="status">{shot?'Revisa la foto. Si quedó bien, úsala.':state==='live'?'Encuadra y toma la foto.':state==='starting'?'Activando la cámara…':''}</p></div>
  <div className="flex justify-end gap-2 flex-wrap">{shot?<><button type="button" className="button-outline" onClick={()=>setShot(null)}><RotateCcw size={15}/>Repetir</button><button type="button" className="button-primary" onClick={()=>{onUse(shot.file);onClose();}}><Check size={15}/>Usar esta foto</button></>:<><button type="button" className="button-outline" onClick={onClose}>Cancelar</button><button type="button" className="button-primary" disabled={state!=='live'} onClick={capture}><Camera size={15}/>Capturar</button></>}</div></Modal>;
}
/** Las dos formas de cargar una imagen en cualquier módulo: elegir un archivo o tomarla con la cámara. */
export function PhotoSource({label,onPick,uploadText='Subir',cameraText='Tomar foto'}:{label:string;onPick:(file:File)=>void;uploadText?:string;cameraText?:string}){
 const [camera,setCamera]=useState(false);
 return <div className="photo-source"><label className="button-outline"><Upload size={14}/>{uploadText}<input className="sr-only" type="file" accept="image/*" aria-label={`Subir foto: ${label}`} onChange={e=>{const f=e.target.files?.[0];if(f)onPick(f);e.target.value='';}}/></label><button type="button" className="button-outline" aria-label={`Tomar foto: ${label}`} onClick={()=>setCamera(true)}><Camera size={14}/>{cameraText}</button>{camera&&<CameraCapture title={`Tomar foto: ${label}`} onClose={()=>setCamera(false)} onUse={onPick}/>}</div>;
}
export function PhotoSlot({label,onChange}:{label:string;onChange?:(has:boolean)=>void}){
 const [url,setUrl]=useState<string|null>(null);const [note,setNote]=useState('');
 useEffect(()=>()=>{if(url)URL.revokeObjectURL(url);},[url]);
 return <div className={`photo-slot ${url?'filled':''}`}><div className="photo-body">{url?<img src={url} alt={`Foto: ${label}`}/>:<span className="photo-empty"><Camera size={22}/></span>}<strong>{label}</strong><PhotoSource label={label} cameraText="Tomar" onPick={f=>{setUrl(URL.createObjectURL(f));onChange?.(true);}}/></div>{url&&<><input aria-label={`Anotación de ${label}`} placeholder="Anotación…" value={note} onChange={e=>setNote(e.target.value)}/><button type="button" className="photo-remove" aria-label={`Quitar foto de ${label}`} onClick={()=>{setUrl(null);setNote('');onChange?.(false);}}><Trash2 size={14}/></button></>}</div>;
}

export function SignaturePad({onChange}:{onChange:(signed:boolean)=>void}){
 const canvas=useRef<HTMLCanvasElement>(null);const drawing=useRef(false);const [dirty,setDirty]=useState(false);const [saved,setSaved]=useState(false);
 useEffect(()=>{const c=canvas.current;if(!c)return;c.width=c.clientWidth;c.height=c.clientHeight;},[]);
 const point=(e:React.PointerEvent<HTMLCanvasElement>)=>{const r=e.currentTarget.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};};
 const start=(e:React.PointerEvent<HTMLCanvasElement>)=>{const ctx=e.currentTarget.getContext('2d');if(!ctx||saved)return;e.currentTarget.setPointerCapture(e.pointerId);drawing.current=true;const p=point(e);ctx.strokeStyle=getComputedStyle(e.currentTarget).color;ctx.lineWidth=2.2;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(p.x,p.y);};
 const move=(e:React.PointerEvent<HTMLCanvasElement>)=>{if(!drawing.current)return;const ctx=e.currentTarget.getContext('2d');if(!ctx)return;const p=point(e);ctx.lineTo(p.x,p.y);ctx.stroke();if(!dirty)setDirty(true);};
 const clear=()=>{const c=canvas.current;c?.getContext('2d')?.clearRect(0,0,c.width,c.height);setDirty(false);setSaved(false);onChange(false);};
 return <div className="signature-pad"><canvas ref={canvas} aria-label="Área de firma del cliente" role="img" className={saved?'saved':''} onPointerDown={start} onPointerMove={move} onPointerUp={()=>{drawing.current=false;}} onPointerLeave={()=>{drawing.current=false;}}/>{!dirty&&<span className="signature-hint">Firma aquí con el dedo o el mouse</span>}<div className="flex gap-2 mt-3"><button type="button" className="button-primary" disabled={!dirty||saved} onClick={()=>{setSaved(true);onChange(true);toast.success('Firma guardada en esta demostración.');}}>{saved?'Firma guardada':'Guardar firma'}</button><button type="button" className="button-outline" disabled={!dirty} onClick={clear}>Borrar</button></div></div>;
}

export function QRCodeCard({value,title,caption}:{value:string;title:string;caption?:string}){return <div className="qr-card"><div className="qr-surface"><QRCodeSVG value={value} size={148} bgColor="var(--qr-background)" fgColor="var(--qr-foreground)" title={title}/></div><div><strong>{title}</strong>{caption&&<p>{caption}</p>}<button type="button" className="button-outline mt-3" onClick={()=>copyText(value)}><Copy size={14}/>Copiar</button></div></div>;}
export function printPage(){window.print();}
