import {useState} from 'react';
import {Link} from '@tanstack/react-router';
import {Search,Clock,Bell,FileText,Receipt,ArrowRight,Camera,ShieldCheck,Eye,EyeOff,GripVertical,Users} from 'lucide-react';
import {toast} from 'sonner';
import {PageHeading,PlateBadge,StatusBadge} from './shared';
import {statuses,assignTechnicians,initials,number,type WorkOrder} from './data';
import {useRafi} from './context';
import {Drawer,Modal,TabBar,Chip,Info,EmptyState,PhotoSlot} from './kit';

const duration=(m:number)=>`${Math.floor(m/60)} h ${String(m%60).padStart(2,'0')} m`;
const stageTone:Record<string,string>={
 'Agendado':'agendado',
 'Recepcionado':'recepcionado',
 'Diagnóstico':'diagnostico',
 'Esperando aprobación':'aprobacion',
 'Mantenimiento':'mantenimiento',
 'Control de calidad':'calidad',
 'Limpieza y pre-entrega':'limpieza',
 'Facturación':'facturacion',
};
const qcPoints:{group:string;points:string[]}[]=[
 {group:'Preventivo',points:['Nivel y calidad de aceite verificados','Filtros instalados y sin fugas','Presión de neumáticos ajustada','Niveles de líquidos completos']},
 {group:'Correctivo',points:['El síntoma reportado ya no se presenta','Prueba de ruta realizada','Piezas reemplazadas entregadas o registradas']},
 {group:'General',points:['Sin testigos encendidos en el tablero','Torque de ruedas verificado','Vehículo limpio y sin herramientas','Kilometraje de salida registrado']},
];
const baseHistory=['Vehículo recibido e inspección inicial registrada','Diagnóstico iniciado por el técnico','Nota interna: confirmar disponibilidad de repuestos','Trabajos de mantenimiento en marcha'];

export function Processes(){
 const {company,orders,updateOrder,quotes,technicians}=useRafi();
 const [assign,setAssign]=useState<string|null>(null);const [picked,setPicked]=useState<string[]>([]);
 const team=technicians.filter(t=>t.companies.includes(company.id));const assignOrder=orders.find(o=>o.id===assign);
 const openAssign=(o:WorkOrder)=>{setPicked(o.technicians);setAssign(o.id);};
 const load=(name:string)=>orders.filter(o=>o.companyId===company.id&&o.status!=='Facturación'&&o.technicians.includes(name)).length;
 const options=assignOrder?[...team.filter(t=>t.status==='Activo'||assignOrder.technicians.includes(t.name)).map(t=>({name:t.name,detail:`${t.specialties.join(', ')||'Sin habilidades'} · ${load(t.name)} OT`})),...assignOrder.technicians.filter(n=>!team.some(t=>t.name===n)).map(n=>({name:n,detail:'Ya no pertenece a esta empresa'}))]:[];
 const saveAssign=()=>{if(!assignOrder)return;const next=assignTechnicians(picked);updateOrder(assignOrder.id,next);toast.success(next.technicians.length?`${assignOrder.id} asignada a ${next.technician}`:`${assignOrder.id} quedó sin técnicos`);setAssign(null);};
 const [q,setQ]=useState('');const [tech,setTech]=useState('');const [priority,setPriority]=useState('');const [type,setType]=useState('');
 const [selected,setSelected]=useState<string|null>(null);const [tab,setTab]=useState('Orden');const [dragging,setDragging]=useState<string|null>(null);const [over,setOver]=useState<string|null>(null);
 const [qc,setQc]=useState<string|null>(null);const [answers,setAnswers]=useState<Record<string,'Sí'|'No'>>({});const [hidden,setHidden]=useState<string[]>([`2`]);
 const list=orders.filter(o=>o.companyId===company.id&&(!q||`${o.id} ${o.vehicle.plate} ${o.vehicle.owner} ${o.vehicle.brand} ${o.vehicle.model}`.toLowerCase().includes(q.toLowerCase()))&&(!tech||o.technicians.includes(tech))&&(!priority||o.priority===priority)&&(!type||o.type===type));
 const order=orders.find(o=>o.id===selected);const qcOrder=orders.find(o=>o.id===qc);
 const move=(o:WorkOrder,status:string)=>{if(o.status===status)return;updateOrder(o.id,{status,minutes:0,alerts:o.alerts.filter(a=>status==='Esperando aprobación'||a!=='Proforma por responder')});toast.success(`${o.id} pasó a «${status}»`);};
 const allPoints=qcPoints.flatMap(g=>g.points);const answered=allPoints.every(p=>answers[p]);const failed=allPoints.some(p=>answers[p]==='No');
 const openQc=(id:string)=>{setAnswers({});setQc(id);};
 const quote=order?quotes.find(x=>x.orderId===order.id):undefined;

 return <><PageHeading title="Tablero de procesos" description="Sigue cada orden, desde la recepción hasta la entrega."><Link to="/recepcion" className="button-primary">Recibir vehículo<ArrowRight size={16}/></Link></PageHeading>
 <div className="data-toolbar board-toolbar"><label className="search-box"><Search size={16}/><input aria-label="Buscar en el tablero" placeholder="Buscar OT, placa o cliente…" value={q} onChange={e=>setQ(e.target.value)}/></label>
  <label className="filter-button"><select aria-label="Técnico" value={tech} onChange={e=>setTech(e.target.value)}><option value="">Técnico: todos</option>{team.map(t=><option key={t.id}>{t.name}</option>)}</select></label>
  <label className="filter-button"><select aria-label="Prioridad" value={priority} onChange={e=>setPriority(e.target.value)}><option value="">Prioridad: todas</option><option>Alta</option><option>Media</option><option>Normal</option></select></label>
  <label className="filter-button"><select aria-label="Tipo" value={type} onChange={e=>setType(e.target.value)}><option value="">Tipo: todos</option><option>Preventivo</option><option>Correctivo</option></select></label>
  <span className="text-xs text-muted-foreground ml-auto">{list.length} órdenes · arrastra una tarjeta para cambiar su etapa</span></div>
 <div className="kanban">{statuses.map(s=>{const cards=list.filter(o=>o.status===s);return <section className={`kanban-column ${over===s?'drop-target':''}`} data-stage={stageTone[s]} key={s} aria-label={s} onDragOver={e=>{e.preventDefault();setOver(s);}} onDragLeave={()=>setOver(null)} onDrop={e=>{e.preventDefault();setOver(null);const o=orders.find(x=>x.id===dragging);if(o)move(o,s);setDragging(null);}}>
   <h2>{s}<span>{cards.length}</span></h2>{cards.length===0&&<p className="kanban-empty">Sin órdenes en esta etapa</p>}
   {cards.map(o=><article className={`kanban-card ${dragging===o.id?'dragging':''}`} key={o.id} draggable onDragStart={e=>{e.dataTransfer.setData('text/plain',o.id);e.dataTransfer.effectAllowed='move';setDragging(o.id);}} onDragEnd={()=>{setDragging(null);setOver(null);}}>
    <div><button className="kanban-open" onClick={()=>{setSelected(o.id);setTab('Orden');}} aria-label={`Abrir ${o.id}`}><GripVertical size={13}/><strong>{o.id}</strong></button><span className={`priority ${o.priority==='Alta'?'high':''}`}>{o.priority}</span></div>
    <PlateBadge plate={o.vehicle.plate}/><h3>{o.vehicle.brand} {o.vehicle.model}</h3><p>{o.vehicle.owner}</p>
    <div className="chip-row"><Chip tone={o.type==='Correctivo'?'info':'primary'}>{o.type}</Chip>{o.alerts.map(al=><Chip key={al} tone="warning">{al}</Chip>)}</div>
    <footer><button className="tech-button" aria-label={`Técnicos de ${o.id}`} title="Asignar uno o varios técnicos" onClick={()=>openAssign(o)}><span className="avatar-stack">{o.technicians.length?o.technicians.slice(0,3).map(n=><span className="avatar" key={n}>{initials(n)}</span>):<span className="avatar">—</span>}</span><span className="tech-names">{o.technicians.length===0?'Asignar técnicos':o.technicians.length===1?o.technicians[0]:`${o.technicians[0]} +${o.technicians.length-1}`}</span></button><Clock size={12}/><span>{duration(o.minutes)}</span></footer>
    <div className="kanban-actions"><button title="Avisar al cliente" aria-label={`Avisar al cliente de ${o.id}`} onClick={()=>toast.info('Aviso simulado: en la demostración no se envían mensajes.')}><Bell size={13}/></button><Link to="/facturas" title="Pre-factura" aria-label={`Pre-factura de ${o.id}`}><FileText size={13}/></Link>{s==='Control de calidad'?<button className="wide" onClick={()=>openQc(o.id)}><ShieldCheck size={13}/>Control de calidad</button>:s!=='Facturación'&&<button className="wide" onClick={()=>move(o,'Facturación')}><Receipt size={13}/>Listo para facturar</button>}</div>
   </article>)}</section>;})}</div>

 <Drawer open={!!order} onClose={()=>setSelected(null)} title={order?`${order.id} · ${order.vehicle.brand} ${order.vehicle.model}`:''}>{order&&<div className="space-y-5">
  <div className="flex items-center gap-3 flex-wrap"><PlateBadge plate={order.vehicle.plate}/><StatusBadge status={order.status}/><Chip tone={order.priority==='Alta'?'danger':'neutral'}>Prioridad {order.priority.toLowerCase()}</Chip></div>
  <TabBar tabs={['Orden','Historial']} value={tab} onChange={setTab} label="Detalle de la orden"/>
  {tab==='Orden'?<>
   <div className="info-grid"><Info label="Cliente">{order.vehicle.owner}</Info><Info label="Kilometraje">{number(order.vehicle.km)} km</Info><Info label="Tipo">{order.type}</Info><Info label="Tiempo en etapa">{duration(order.minutes)}</Info></div>
   <div><h3 className="drawer-heading">Técnicos</h3><div className="chip-row items-center">{order.technicians.map(n=><Chip key={n} tone="primary">{n}</Chip>)}{order.technicians.length===0&&<span className="text-sm text-muted-foreground">Sin asignar</span>}<button className="button-outline" onClick={()=>openAssign(order)}><Users size={14}/>Cambiar técnicos</button></div></div>
   <label className="field-label">Mover a la etapa<select value={order.status} onChange={e=>move(order,e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
   <div><h3 className="drawer-heading">Trabajos asignados</h3><ul className="task-list">{[{task:order.service,who:order.technician,done:true},{task:'Revisión de 21 puntos',who:order.technician,done:order.status!=='Recepcionado'},{task:'Lavado de cortesía',who:'Patio',done:false}].map(t=><li key={t.task}><span className={`task-check ${t.done?'done':''}`}/><div><strong>{t.task}</strong><small>{t.who}</small></div><Chip tone={t.done?'success':'neutral'}>{t.done?'Hecho':'Pendiente'}</Chip></li>)}</ul></div>
   <div><h3 className="drawer-heading">Hallazgos</h3><div className="finding"><span className="finding-photo"><Camera size={18}/></span><div><strong>Filtro de aire con desgaste</strong><p>Se recomienda reemplazo. Agrega la foto de evidencia subiéndola o tomándola con la cámara.</p></div></div><div className="photo-grid mt-3"><PhotoSlot label="Foto del hallazgo"/></div></div>
   <div><h3 className="drawer-heading">Documentos</h3><div className="doc-links"><button onClick={()=>toast.info('Hoja de revisión de ejemplo: aún no hay archivo adjunto.')}><FileText size={15}/>Revisión</button>{quote?<Link to="/cotizaciones"><FileText size={15}/>Proforma {quote.id}</Link>:<Link to="/cotizaciones"><FileText size={15}/>Crear proforma</Link>}<Link to="/facturas"><Receipt size={15}/>Factura</Link></div></div>
   <div className="flex flex-wrap gap-2"><button className="button-primary" onClick={()=>openQc(order.id)}><ShieldCheck size={15}/>Control de calidad</button><Link to="/seguimiento/$token" params={{token:'demo'}} className="button-outline">Ver seguimiento del cliente</Link></div>
  </>:<ol className="timeline">{[...baseHistory.slice(0,Math.max(1,Math.min(4,statuses.indexOf(order.status)))).map((t,i)=>({t,i}))].reverse().map(({t,i})=><li key={i}><i/><div><strong>{t}</strong><small>{order.date} · {`${String(9+i).padStart(2,'0')}:${i%2?'30':'00'}`} · {order.technician}</small><button className="visibility-toggle" aria-pressed={!hidden.includes(String(i))} onClick={()=>setHidden(prev=>prev.includes(String(i))?prev.filter(x=>x!==String(i)):[...prev,String(i)])}>{hidden.includes(String(i))?<><EyeOff size={13}/>No visible para el cliente</>:<><Eye size={13}/>Visible para el cliente</>}</button></div></li>)}</ol>}
 </div>}</Drawer>

 <Modal open={!!assignOrder} onClose={()=>setAssign(null)} title={`Técnicos de ${assignOrder?.id??''}`}>{assignOrder&&<><p className="text-sm text-muted-foreground">Marca a todas las personas que trabajarán en esta orden.</p>
  {options.length?<ul className="pick-list">{options.map(t=><li key={t.name}><label><input type="checkbox" checked={picked.includes(t.name)} onChange={()=>setPicked(prev=>prev.includes(t.name)?prev.filter(x=>x!==t.name):[...prev,t.name])}/><span className="avatar">{initials(t.name)}</span><span className="cell-stack"><strong>{t.name}</strong><small>{t.detail}</small></span></label></li>)}</ul>:<EmptyState title="Aún no hay técnicos en esta empresa" text="Agrégalos en el módulo Técnicos."><Link to="/tecnicos" className="button-outline">Ir a Técnicos</Link></EmptyState>}
  <div className="flex justify-between items-center gap-2 flex-wrap"><small className="text-muted-foreground">{picked.length} seleccionado{picked.length===1?'':'s'}</small><div className="flex gap-2"><button className="button-outline" onClick={()=>setAssign(null)}>Cancelar</button><button className="button-primary" onClick={saveAssign}>Guardar técnicos</button></div></div></>}</Modal>

 <Modal open={!!qcOrder} onClose={()=>setQc(null)} title={`Control de calidad · ${qcOrder?.id??''}`} wide>{qcOrder&&<><p className="text-sm text-muted-foreground">Responde cada punto. La aprobación se habilita cuando todos están respondidos.</p>
  {qcPoints.map(g=><fieldset key={g.group} className="qc-group"><legend>{g.group}</legend>{g.points.map(p=><div className="qc-row" key={p} role="radiogroup" aria-label={p}><span>{p}</span><div>{(['Sí','No'] as const).map(v=><button key={v} role="radio" aria-checked={answers[p]===v} className={answers[p]===v?(v==='Sí'?'yes':'no'):''} onClick={()=>setAnswers({...answers,[p]:v})}>{v}</button>)}</div></div>)}</fieldset>)}
  {!answered&&<EmptyState title={`Faltan ${allPoints.filter(p=>!answers[p]).length} puntos por responder`}/>}
  <div className="flex justify-end gap-2"><button className="button-outline" onClick={()=>setQc(null)}>Cerrar</button>{failed&&answered?<button className="button-primary" onClick={()=>{move(qcOrder,'Mantenimiento');setQc(null);}}>Devolver a mantenimiento</button>:<button className="button-primary" disabled={!answered} onClick={()=>{move(qcOrder,'Limpieza y pre-entrega');setQc(null);}}><ShieldCheck size={15}/>Aprobado para entrega</button>}</div></>}</Modal>
 </>;
}
