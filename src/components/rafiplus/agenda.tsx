import {useEffect,useRef,useState} from 'react';
import {Link} from '@tanstack/react-router';
import {format,parseISO} from 'date-fns';
import {es} from 'date-fns/locale';
import {CalendarPlus,ArrowLeft,ScanLine,CalendarDays,ArrowRight,Camera,Smartphone,Globe,Phone,Store,AlertTriangle} from 'lucide-react';
import {PageHeading,PlateBadge,StatusBadge} from './shared';
import {TODAY,SLOT_CAPACITY,shortDate,type Appointment} from './data';
import {BookingFlow} from './booking';
import {toast} from 'sonner';
import {useRafi} from './context';
import {DataTable,Modal,TabBar,Info,Chip,EmptyState,type Column} from './kit';

const week=['2026-12-14','2026-12-15','2026-12-16','2026-12-17','2026-12-18','2026-12-19'];
const slots=Array.from({length:20},(_,i)=>`${String(8+Math.floor(i/2)).padStart(2,'0')}:${i%2?'30':'00'}`);
const capacity=SLOT_CAPACITY;
const originIcon={App:Smartphone,Web:Globe,'Teléfono':Phone,Presencial:Store} as const;
const longDate=(iso:string)=>{const text=format(parseISO(iso),"EEEE, d 'de' MMMM 'de' yyyy",{locale:es});return text.charAt(0).toUpperCase()+text.slice(1);};
const tone=(status:string)=>status==='Pendiente'?'warning':status==='En sala'?'info':['Cancelada','No asistió'].includes(status)?'danger':status==='Cumplida'?'neutral':'success';

interface Detector {detect:(source:HTMLVideoElement)=>Promise<{rawValue:string}[]>}
function QrScanner({onCode}:{onCode:(code:string)=>void}){
 const video=useRef<HTMLVideoElement>(null);const [message,setMessage]=useState('Activando la cámara…');const handler=useRef(onCode);handler.current=onCode;
 useEffect(()=>{let stream:MediaStream|null=null;let timer:number|undefined;let cancelled=false;
  (async()=>{try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});if(cancelled){stream.getTracks().forEach(t=>t.stop());return;}const el=video.current;if(!el)return;el.srcObject=stream;await el.play();
    const Ctor=(window as unknown as Record<string,(new(o:{formats:string[]})=>Detector)|undefined>)['BarcodeDetector'];
    if(!Ctor){setMessage('Este navegador no lee códigos QR con la cámara. Ingresa el código de 6 dígitos.');return;}
    const detector=new Ctor({formats:['qr_code']});setMessage('Apunta la cámara al código QR de la cita.');
    timer=window.setInterval(async()=>{try{const found=await detector.detect(el);const value=found[0]?.rawValue;if(value)handler.current(value);}catch{/* cuadro aún no disponible */}},500);
   }catch{setMessage('No pudimos usar la cámara. Revisa el permiso o ingresa el código manualmente.');}})();
  return()=>{cancelled=true;if(timer)window.clearInterval(timer);stream?.getTracks().forEach(t=>t.stop());};},[]);
 return <div className="scanner"><video ref={video} muted playsInline aria-label="Vista de la cámara"/><p role="status">{message}</p></div>;
}

export function Agenda(){
 const {company,appts,checkIn,updateAppt}=useRafi();const [view,setView]=useState('Día');const [booking,setBooking]=useState(false);const [date,setDate]=useState(TODAY);const [detail,setDetail]=useState<string|null>(null);
 const [scan,setScan]=useState(false);const [camera,setCamera]=useState(false);const [code,setCode]=useState('');const [error,setError]=useState('');const [matched,setMatched]=useState<string|null>(null);
 const list=appts.filter(a=>a.companyId===company.id);const day=list.filter(a=>a.date===date).sort((a,b)=>a.time.localeCompare(b.time));const current=list.find(a=>a.id===detail);const match=list.find(a=>a.id===matched);
 const validate=(value:string)=>{const digits=value.match(/\d{6}/)?.[0]??'';const a=list.find(x=>x.code===digits);setCode(digits||value);setError(a?'':'No existe una cita con ese código en esta empresa.');setMatched(a?.id??null);if(a)setCamera(false);};
 const closeScan=()=>{setScan(false);setCamera(false);setCode('');setError('');setMatched(null);};
 const card=(a:Appointment)=><button className={`slot-card tone-${tone(a.status)}`} onClick={()=>setDetail(a.id)} aria-label={`Cita de ${a.customer} a las ${a.time}`}><strong>{a.time} · {a.customer}</strong><small>{a.plate} · {a.service}</small><span>{a.status}{a.oversold?' · Sobreventa':''}</span></button>;
 const columns:Column<Appointment>[]=[{header:'FECHA Y HORA',cell:r=><div className="cell-stack"><strong>{shortDate(r.date)}</strong><small>{r.time}</small></div>,sort:r=>`${r.date} ${r.time}`},{header:'CLIENTE',cell:r=><div className="cell-stack"><strong>{r.customer}</strong><small>{r.plate} · {r.vehicle}</small></div>,sort:r=>r.customer},{header:'SERVICIO',cell:r=>r.service,sort:r=>r.service},{header:'ORIGEN',cell:r=>r.origin,sort:r=>r.origin},{header:'ESTADO',cell:r=><StatusBadge status={r.status}/>,sort:r=>r.status}];

 const booked=(a?:Appointment)=>{setBooking(false);if(!a)return;if(a.companyId===company.id){setView('Día');setDate(a.date);}else toast.info('La cita quedó en la agenda de la otra sucursal. Cambia de empresa para verla.');};
 if(booking)return <><PageHeading title="Agendar cita" description="Agenda la cita por el cliente: elige el taller, su vehículo y el horario."><button className="button-outline" onClick={()=>setBooking(false)}><ArrowLeft size={16}/>Volver a la agenda</button></PageHeading><BookingFlow key={company.id} mode="taller" defaultCompanyId={company.id} onDone={booked}/></>;

 return <><PageHeading title="Agenda / Citas" description="Un día bien organizado empieza con una buena agenda."><button className="button-outline" onClick={()=>setScan(true)}><ScanLine size={17}/>Check-in por código</button><button className="button-primary" onClick={()=>setBooking(true)}><CalendarPlus size={17}/>Agendar cita</button></PageHeading>
  <div className="agenda-date"><CalendarDays size={22}/><div><h2>{view==='Día'?longDate(date):view==='Semana'?'Semana del 14 al 19 de diciembre de 2026':'Todas las citas'}</h2><p>{view==='Día'?day.length:list.length} citas · {company.branch} · {capacity} vehículos por horario</p></div><Link to="/portal" className="button-outline ml-auto">Ver portal del cliente<ArrowRight size={15}/></Link></div>
  <div className="agenda-controls"><TabBar tabs={['Día','Semana','Lista']} value={view} onChange={setView} label="Vista de la agenda"/>{view==='Día'&&<div className="day-picker" role="group" aria-label="Elegir día">{week.map(d=><button key={d} aria-pressed={d===date} className={d===date?'active':''} onClick={()=>setDate(d)}><small>{format(parseISO(d),'EEE',{locale:es})}</small><strong>{d.slice(8)}</strong><i>{list.filter(a=>a.date===d).length}</i></button>)}</div>}</div>
  {view==='Día'&&(day.length===0?<section className="panel"><EmptyState title="Sin citas este día" text="Agenda una cita para un cliente o espera las que lleguen desde el portal."><button className="button-primary" onClick={()=>setBooking(true)}><CalendarPlus size={15}/>Agendar cita</button></EmptyState></section>:<section className="panel day-grid">{slots.filter(s=>s<='17:30').map(s=>{const inSlot=day.filter(a=>a.time===s);return <div key={s} className={`day-row ${inSlot.length?'':'empty'}`}><span>{s}</span><div>{inSlot.map(a=><span key={a.id} className="contents">{card(a)}</span>)}{inSlot.length>capacity&&<Chip tone="warning">Sobre la capacidad</Chip>}</div></div>;})}</section>)}
  {view==='Semana'&&<div className="week-grid">{week.map(d=><section key={d} className="panel week-col"><h3>{format(parseISO(d),'EEEE d',{locale:es})}</h3>{list.filter(a=>a.date===d).sort((a,b)=>a.time.localeCompare(b.time)).map(a=><span key={a.id} className="contents">{card(a)}</span>)}{!list.some(a=>a.date===d)&&<p>Sin citas</p>}</section>)}</div>}
  {view==='Lista'&&<DataTable rows={list} columns={columns} rowKey={r=>r.id} rowLabel={r=>`la cita de ${r.customer}`} searchText={r=>`${r.customer} ${r.plate} ${r.code} ${r.service}`} filters={[{label:'Estado',get:r=>r.status},{label:'Origen',get:r=>r.origin}]} onRow={r=>setDetail(r.id)} searchPlaceholder="Buscar cliente, placa o código…"/>}

  <Modal open={!!current} onClose={()=>setDetail(null)} title="Detalle de la cita">{current&&(()=>{const Origin=originIcon[current.origin as keyof typeof originIcon]??Store;return <div className="space-y-4"><div className="flex items-center gap-3 flex-wrap"><PlateBadge plate={current.plate}/><StatusBadge status={current.status}/>{current.oversold&&<Chip tone="warning"><AlertTriangle size={11}/>Sobreventa</Chip>}</div>
   <div className="info-grid"><Info label="Cliente">{current.customer}</Info><Info label="Vehículo">{current.vehicle}</Info><Info label="Fecha y hora">{shortDate(current.date)} · {current.time}</Info><Info label="Servicio">{current.service}</Info><Info label="Origen"><span className="inline-flex items-center gap-1"><Origin size={13}/>{current.origin}</span></Info><Info label="Código">{current.code}</Info></div>
   <div className="quote-box"><small>Descripción del cliente</small><p>«{current.description}»</p></div>
   <div className="flex flex-wrap gap-2">{current.status==='Pendiente'&&<button className="button-outline" onClick={()=>updateAppt(current.id,{status:'Confirmada'})}>Confirmar</button>}{['Pendiente','Confirmada'].includes(current.status)&&<><button className="button-outline" onClick={()=>updateAppt(current.id,{status:'Cancelada'})}>Cancelar cita</button><button className="button-outline" onClick={()=>updateAppt(current.id,{status:'No asistió'})}>No asistió</button><button className="button-primary" onClick={()=>checkIn(current.id)}>Hacer check-in</button></>}{current.status==='En sala'&&<Link className="button-primary" to="/recepcion" search={{appointment:current.id}}>Crear orden de ingreso<ArrowRight size={16}/></Link>}</div></div>;})()}</Modal>

  <Modal open={scan} onClose={closeScan} title="Check-in de cita"><p className="text-muted-foreground text-sm">Escanea el QR del cliente o ingresa el código de 6 dígitos. Prueba con <strong>{list[0]?.code}</strong> en esta empresa.</p>
   {camera?<QrScanner onCode={validate}/>:<button className="button-outline" onClick={()=>setCamera(true)}><Camera size={15}/>Escanear QR con la cámara</button>}
   <label className="field-label">Código de la cita<input maxLength={6} inputMode="numeric" value={code} onChange={e=>setCode(e.target.value)} placeholder="482631"/></label>{error&&<p className="text-danger text-sm" role="alert">{error}</p>}
   <button className="button-primary" onClick={()=>validate(code)}>Validar código</button>
   {match&&<div className="panel p-4 space-y-3"><div className="flex items-center gap-3 flex-wrap"><PlateBadge plate={match.plate}/><StatusBadge status={match.status}/></div><h3>{match.customer}</h3><p className="text-muted-foreground text-xs">{match.vehicle} · {match.service} · {shortDate(match.date)} {match.time}</p><div className="flex flex-wrap gap-2">{match.status!=='En sala'&&<button className="button-outline" onClick={()=>checkIn(match.id)}>Hacer check-in</button>}<Link className="button-primary" to="/recepcion" search={{appointment:match.id}}>Crear orden de ingreso<ArrowRight size={16}/></Link></div></div>}</Modal></>;
}
