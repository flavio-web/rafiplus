import {useState} from 'react';
import {Link} from '@tanstack/react-router';
import {Car,ClipboardList,Search,CheckCircle2,AlertTriangle,Printer,MessageCircle,Sparkles,Lightbulb,Fuel,UserCheck,ArrowRight} from 'lucide-react';
import {toast} from 'sonner';
import {PageHeading,PlateBadge,StatusBadge} from './shared';
import {vehicles,customers,maintenanceRules,symptomHints,technicianNames,number,type WorkOrder} from './data';
import {useRafi} from './context';
import {VoiceTextarea,PhotoSlot,SignaturePad,QRCodeCard,Modal,Timeline,printPage} from './kit';

const photoSlots=['Frente','Atrás','Lateral izquierdo','Lateral derecho','Tablero (km y testigos)','Pertenencias de valor','Piezas dañadas','Repuestos entregados por el cliente','Matrícula'];
const zones=['Parachoques delantero','Capó','Guardafango izq.','Parabrisas','Guardafango der.','Puerta del. izq.','Techo','Puerta del. der.','Puerta tras. izq.','Maletero','Puerta tras. der.','Parachoques trasero'];
const fuelLabels=['Vacío','1/8','1/4','3/8','1/2','5/8','3/4','7/8','Lleno'];
const requestable=['Cambio de aceite','Alineación y balanceo','Revisión de frenos','Revisión de 21 puntos','Lavado de cortesía'];
const emptyVehicle={brand:'',model:'',year:'',color:'',engine:'',fuel:'Gasolina',kind:'SUV',use:'Particular',vin:''};
const emptyCustomer={name:'',phone:'',email:'',address:''};

export function Reception({appointment}:{appointment?:string}){
 const {company,appts,orders,addOrder}=useRafi();
 const a=appts.find(x=>x.id===appointment&&x.companyId===company.id);
 const [plate,setPlate]=useState(a?.plate??'');const [km,setKm]=useState('');const [nv,setNv]=useState(emptyVehicle);
 const [idNumber,setIdNumber]=useState(customers.find(c=>c.name===a?.customer)?.idNumber??'');const [nc,setNc]=useState(emptyCustomer);const [noEmail,setNoEmail]=useState(false);
 const [notOwner,setNotOwner]=useState(false);const [bearer,setBearer]=useState({name:'',phone:'',canApprove:false});
 const [report,setReport]=useState(a?.description??'');const [serviceType,setServiceType]=useState('Preventivo');const [corrective,setCorrective]=useState({symptom:'',condition:'',previous:''});const [requested,setRequested]=useState<string[]>([]);
 const [recs,setRecs]=useState<string[]>([]);const [photos,setPhotos]=useState<string[]>([]);const [damage,setDamage]=useState<string[]>([]);const [fuel,setFuel]=useState(4);
 const [priority,setPriority]=useState('Normal');const [hours,setHours]=useState('2');const [technician,setTechnician]=useState('');
 const [signed,setSigned]=useState(false);const [consent,setConsent]=useState(false);const [terms,setTerms]=useState(false);const [done,setDone]=useState<{id:string;link:string}|null>(null);

 const cleanPlate=plate.toUpperCase().replace(/[^A-Z0-9]/g,'');
 const vehicle=vehicles.find(x=>x.plate===cleanPlate);const plateReady=/^[A-Z]{3}\d{3,4}$/.test(cleanPlate);
 const customer=customers.find(c=>c.idNumber===idNumber.trim());const idReady=/^\d{10}(\d{3})?$/.test(idNumber.trim());
 const kmValue=Number(km);const toggle=(list:string[],set:(v:string[])=>void,value:string)=>set(list.includes(value)?list.filter(x=>x!==value):[...list,value]);
 const recommendations=maintenanceRules.map(r=>{const since=r.sinceKm+(vehicle&&kmValue>vehicle.km?kmValue-vehicle.km:0);return {...r,since,state:since>=r.everyKm?'Vencido':since>=r.everyKm*0.85?'Próximo':'Al día'};});
 const hints=symptomHints.filter(h=>h.match.test(`${report} ${corrective.symptom}`));
 const issues=[
  ...(!plateReady?['Ingresa la placa del vehículo (ej. PBX5678)']:!vehicle&&(!nv.brand||!nv.model||!nv.year)?['Completa marca, modelo y año del vehículo nuevo']:[]),
  ...(!km?['Falta el kilometraje de hoy']:vehicle&&kmValue<vehicle.km?[`El kilometraje es menor al último registrado (${number(vehicle.km)} km)`]:[]),
  ...(!idReady?['Ingresa la cédula (10 dígitos) o el RUC (13 dígitos) del cliente']:!customer?[...(!nc.name||!nc.phone?['Completa el nombre y el teléfono del cliente']:[]),...(!nc.email&&!noEmail?['Falta el correo, o marca «No tiene correo»']:[])]:[]),
  ...(notOwner&&!bearer.name?['Falta el nombre de quien trae el auto']:[]),
  ...(!report.trim()?['Describe el motivo de la visita']:[]),
  ...(serviceType==='Correctivo'&&!corrective.symptom?['Para un correctivo, indica el síntoma']:[]),
  ...(!signed?['Falta guardar la firma del cliente']:[]),
  ...(!consent?['Falta la autorización de tratamiento de datos']:[]),
 ];
 const receive=()=>{
  const next=Math.max(...orders.map(o=>Number(o.id.slice(3))))+1;const id=`OT-${String(next).padStart(4,'0')}`;
  const owner=customer?.name??nc.name;const base=vehicle??{id:`new-${next}`,plate:cleanPlate,brand:nv.brand,model:nv.model,year:Number(nv.year),km:kmValue,owner,color:nv.color,fuel:nv.fuel,engine:nv.engine,vin:nv.vin,kind:nv.kind};
  const order:WorkOrder={id,companyId:company.id,vehicle:{...base,km:kmValue},status:'Recepcionado',technician:technician||'Sin asignar',priority,service:serviceType==='Correctivo'?'Diagnóstico general':'Mantenimiento preventivo',type:serviceType==='Garantía'?'Correctivo':serviceType,minutes:0,alerts:[],date:'14/12/2026',total:0};
  addOrder(order);setDone({id,link:`${window.location.origin}/seguimiento/demo`});
 };

 return <><PageHeading title="Recepción de vehículo" description="El primer paso para un servicio que inspira confianza."/>
 {a&&<div className="demo-notice"><UserCheck size={17}/>Datos precargados desde la cita de las {a.time} de {a.customer}.</div>}
 <div className="reception-layout"><div className="space-y-5">
  <section className="panel form-section"><h2><b>1</b>El vehículo</h2>
   <div className="form-grid"><label className="field-label">Placa<input placeholder="Ej. PBX5678" value={plate} onChange={e=>setPlate(e.target.value)} autoCapitalize="characters"/></label><label className="field-label">Kilometraje de hoy<input type="number" inputMode="numeric" placeholder={vehicle?`Último: ${number(vehicle.km)}`:'42600'} value={km} onChange={e=>setKm(e.target.value)}/></label></div>
   {vehicle?<div className="vehicle-preview found"><Car size={35}/><div><h3>{vehicle.brand} {vehicle.model} · {vehicle.year}</h3><p>{vehicle.color} · {vehicle.engine} · {vehicle.fuel} · Propietario: {vehicle.owner}</p></div><PlateBadge plate={vehicle.plate}/></div>
   :plateReady?<div className="inline-create"><p><Search size={15}/>No encontramos la placa <strong>{cleanPlate}</strong>. Regístrala ahora:</p><div className="form-grid three">
     <label className="field-label">Marca<input value={nv.brand} onChange={e=>setNv({...nv,brand:e.target.value})} placeholder="Chevrolet"/></label><label className="field-label">Modelo<input value={nv.model} onChange={e=>setNv({...nv,model:e.target.value})} placeholder="Tracker"/></label><label className="field-label">Año<input type="number" value={nv.year} onChange={e=>setNv({...nv,year:e.target.value})} placeholder="2022"/></label>
     <label className="field-label">Color<input value={nv.color} onChange={e=>setNv({...nv,color:e.target.value})}/></label><label className="field-label">Cilindraje<input value={nv.engine} onChange={e=>setNv({...nv,engine:e.target.value})} placeholder="1.6"/></label><label className="field-label">Combustible<select value={nv.fuel} onChange={e=>setNv({...nv,fuel:e.target.value})}><option>Gasolina</option><option>Diésel</option><option>Híbrido</option><option>Eléctrico</option></select></label>
     <label className="field-label">Tipo<select value={nv.kind} onChange={e=>setNv({...nv,kind:e.target.value})}><option>SUV</option><option>Automóvil</option><option>Camioneta</option><option>Furgoneta</option><option>Moto</option></select></label><label className="field-label">Servicio<select value={nv.use} onChange={e=>setNv({...nv,use:e.target.value})}><option>Particular</option><option>Público</option><option>Comercial</option></select></label><label className="field-label">VIN / chasis<input value={nv.vin} onChange={e=>setNv({...nv,vin:e.target.value})}/></label>
    </div><div className="mt-4 max-w-56"><PhotoSlot label="Matrícula (opcional)"/></div></div>
   :<div className="vehicle-preview"><Car size={35}/><div><h3>Busca un vehículo por su placa</h3><p>Sus datos e historial aparecerán aquí. Prueba con PBX5678.</p></div></div>}
  </section>

  <section className="panel form-section"><h2><b>2</b>Cliente / quién trae el auto</h2>
   <label className="field-label max-w-sm">Cédula / RUC<input inputMode="numeric" placeholder="Ej. 1712345678" value={idNumber} onChange={e=>setIdNumber(e.target.value)}/></label>
   {vehicle&&!customer&&<button type="button" className="link-button" onClick={()=>setIdNumber(customers.find(c=>c.name===vehicle.owner)?.idNumber??'')}>Usar al propietario registrado: {vehicle.owner}</button>}
   {customer?<div className="vehicle-preview found"><UserCheck size={30}/><div><h3>{customer.name}</h3><p>{customer.phone} · {customer.email||'No tiene correo'} · {customer.address}, {customer.city}</p></div></div>
   :idReady&&<div className="inline-create"><p><Search size={15}/>Cliente nuevo. Se creará al recibir el vehículo:</p><div className="form-grid">
     <label className="field-label">Nombre del cliente<input value={nc.name} onChange={e=>setNc({...nc,name:e.target.value})} placeholder="Nombre y apellido"/></label><label className="field-label">Teléfono<input inputMode="tel" value={nc.phone} onChange={e=>setNc({...nc,phone:e.target.value})} placeholder="099 123 4567"/></label>
     <label className="field-label">Correo electrónico<input type="email" disabled={noEmail} value={noEmail?'':nc.email} onChange={e=>setNc({...nc,email:e.target.value})} placeholder="cliente@correo.com"/></label><label className="field-label">Dirección<input value={nc.address} onChange={e=>setNc({...nc,address:e.target.value})}/></label></div>
     <label className="checkbox-label"><input type="checkbox" checked={noEmail} onChange={e=>setNoEmail(e.target.checked)}/>No tiene correo</label></div>}
   <label className="checkbox-label"><input type="checkbox" checked={notOwner} onChange={e=>setNotOwner(e.target.checked)}/>Quien trae el auto no es el dueño</label>
   {notOwner&&<div className="inline-create"><div className="form-grid"><label className="field-label">Nombre de quien lo trae<input value={bearer.name} onChange={e=>setBearer({...bearer,name:e.target.value})}/></label><label className="field-label">Teléfono de contacto<input inputMode="tel" value={bearer.phone} onChange={e=>setBearer({...bearer,phone:e.target.value})}/></label></div><label className="checkbox-label"><input type="checkbox" checked={bearer.canApprove} onChange={e=>setBearer({...bearer,canApprove:e.target.checked})}/>Puede aprobar trabajos adicionales en nombre del dueño</label></div>}
  </section>

  <section className="panel form-section"><h2><b>3</b>Reporte del cliente</h2>
   <VoiceTextarea label="Motivo de la visita" value={report} onChange={setReport} placeholder="Escribe o dicta lo que el cliente cuenta sobre su vehículo…"/>
   <fieldset className="segmented mt-5"><legend>Tipo de servicio</legend>{['Preventivo','Correctivo','Garantía'].map(t=><button type="button" key={t} aria-pressed={serviceType===t} className={serviceType===t?'active':''} onClick={()=>setServiceType(t)}>{t}</button>)}</fieldset>
   {serviceType==='Correctivo'&&<div className="form-grid three mt-4"><label className="field-label">Síntoma<input value={corrective.symptom} onChange={e=>setCorrective({...corrective,symptom:e.target.value})} placeholder="Ej. vibra el volante"/></label><label className="field-label">Condición<input value={corrective.condition} onChange={e=>setCorrective({...corrective,condition:e.target.value})} placeholder="En frío, sobre 90 km/h…"/></label><label className="field-label">Trabajos previos<input value={corrective.previous} onChange={e=>setCorrective({...corrective,previous:e.target.value})} placeholder="Qué se hizo antes"/></label></div>}
   <p className="field-label mt-5">Mantenimientos solicitados</p><div className="chip-row">{requestable.map(r=><button type="button" key={r} aria-pressed={requested.includes(r)} className={`chip-toggle ${requested.includes(r)?'active':''}`} onClick={()=>toggle(requested,setRequested,r)}>{r}</button>)}</div>
  </section>

  <section className="panel form-section"><h2><b>4</b>Recomendaciones inteligentes</h2>
   <p className="section-help"><Sparkles size={15}/>{km?`Según ${number(kmValue)} km y el historial del vehículo.`:'Ingresa el kilometraje para afinar estas sugerencias.'}</p>
   <div className="rec-list">{recommendations.map(r=><label key={r.name} className={`rec-item ${recs.includes(r.name)?'selected':''}`}><input type="checkbox" checked={recs.includes(r.name)} onChange={()=>toggle(recs,setRecs,r.name)}/><div><strong>{r.name}</strong><small>Cada {number(r.everyKm)} km · último hace {number(r.since)} km</small><small>{r.hours} h estimadas · {r.parts}</small></div><StatusBadge status={r.state}/></label>)}</div>
   {hints.length>0&&<div className="hint-box"><strong><Lightbulb size={15}/>Sugerencias para el diagnóstico</strong>{hints.map(h=><p key={h.hint}>{h.hint}</p>)}<small>Son sugerencias según el síntoma descrito, no pasos obligatorios.</small></div>}
  </section>

  <section className="panel form-section"><h2><b>5</b>Inspección fotográfica</h2>
   <div className="photo-grid">{photoSlots.map(n=><PhotoSlot key={n} label={n} onChange={has=>setPhotos(prev=>has?[...new Set([...prev,n])]:prev.filter(x=>x!==n))}/>)}</div>
   <p className="section-help mt-3">{photos.length} de {photoSlots.length} fotos tomadas. Las fotos se quedan en este dispositivo durante la demostración.</p>
   <div className="inspection-extra"><div><p className="field-label">Golpes y rayones <span className="text-muted-foreground font-normal">· toca las zonas afectadas</span></p><div className="car-diagram" role="group" aria-label="Diagrama del vehículo">{zones.map(z=><button type="button" key={z} aria-pressed={damage.includes(z)} className={damage.includes(z)?'marked':''} onClick={()=>toggle(damage,setDamage,z)}>{z}</button>)}</div><p className="section-help mt-2">{damage.length?`Marcado: ${damage.join(', ')}`:'Sin golpes ni rayones marcados.'}</p></div>
    <label className="field-label fuel-field"><span><Fuel size={15}/>Nivel de combustible: <strong>{fuelLabels[fuel]}</strong></span><input type="range" min={0} max={8} step={1} value={fuel} onChange={e=>setFuel(Number(e.target.value))}/><span className="fuel-scale"><i>E</i><i>½</i><i>F</i></span></label></div>
  </section>

  <section className="panel form-section"><h2><b>6</b>Prioridad y tiempo estimado</h2>
   <div className="form-grid three"><fieldset className="segmented"><legend>Prioridad</legend>{['Normal','Media','Alta'].map(p=><button type="button" key={p} aria-pressed={priority===p} className={priority===p?'active':''} onClick={()=>setPriority(p)}>{p}</button>)}</fieldset><label className="field-label">Tiempo estimado (horas)<input type="number" min={0} step={0.5} value={hours} onChange={e=>setHours(e.target.value)}/></label><label className="field-label">Técnico (opcional)<select value={technician} onChange={e=>setTechnician(e.target.value)}><option value="">Asignar después</option>{technicianNames.map(t=><option key={t}>{t}</option>)}</select></label></div>
  </section>

  <section className="panel form-section"><h2><b>7</b>Firma del cliente</h2>
   <SignaturePad onChange={setSigned}/>
   <label className="checkbox-label"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>Autorizo el tratamiento de mis datos personales y el ingreso del vehículo.</label>
   <button type="button" className="link-button" onClick={()=>setTerms(true)}>Ver condiciones</button>
  </section>

  <div className="reception-bar" role="status">{issues.length>0?<div className="reception-issues"><AlertTriangle size={17}/><div><strong>Faltan {issues.length} datos para recibir el vehículo</strong><ul>{issues.slice(0,3).map(i=><li key={i}>{i}</li>)}</ul>{issues.length>3&&<small>y {issues.length-3} más…</small>}</div></div>:<div className="reception-issues ok"><CheckCircle2 size={17}/><strong>Todo listo para recibir el vehículo</strong></div>}<button className="button-primary" disabled={issues.length>0} onClick={receive}>Recibir vehículo<ArrowRight size={16}/></button></div>
 </div>

 <aside className="panel vehicle-history"><h2><ClipboardList size={17}/>Historial del vehículo</h2>{vehicle?<><PlateBadge plate={vehicle.plate}/><h3>{vehicle.brand} {vehicle.model} · {vehicle.year}</h3><Timeline items={[{title:'Cambio de aceite y filtros',meta:`12/09/2026 · ${number(Math.max(0,vehicle.km-5000))} km`,text:'OT-0984 · Servicio completado'},{title:'Revisión de frenos',meta:`18/06/2026 · ${number(Math.max(0,vehicle.km-10200))} km`,text:'OT-0812 · Servicio completado'},{title:'Mantenimiento preventivo',meta:`21/03/2026 · ${number(Math.max(0,vehicle.km-15400))} km`,text:'OT-0655 · Servicio completado'}]}/><div className="maintenance-note"><strong>Próximo mantenimiento</strong><p>Cambio de aceite · {number(vehicle.km)} km</p><StatusBadge status="Próximo"/></div></>:<p className="text-muted-foreground text-xs leading-relaxed">Cuando ingreses una placa registrada verás aquí sus servicios anteriores y el próximo mantenimiento.</p>}</aside></div>

 <Modal open={terms} onClose={()=>setTerms(false)} title="Condiciones de servicio"><ol className="terms-list"><li>El taller no se responsabiliza por objetos de valor no declarados en la recepción.</li><li>Los trabajos adicionales requieren aprobación previa del cliente o de la persona autorizada.</li><li>La mano de obra tiene garantía de 90 días. Los repuestos conservan la garantía del fabricante.</li><li>Pasados 3 días de la notificación de entrega se cobrará bodegaje diario.</li></ol><p className="section-help">Texto de ejemplo. Las condiciones reales se definen en Configuración › Parámetros.</p></Modal>
 <Modal open={done!==null} onClose={()=>setDone(null)} title={`Vehículo recibido · ${done?.id??''}`}><p className="text-sm text-muted-foreground">La orden ya aparece en el tablero de procesos en «Recepcionado». Comparte este enlace para que el cliente siga su vehículo.</p>{done&&<QRCodeCard value={done.link} title="Seguimiento del cliente" caption={`${done.link} · enlace de ejemplo de esta demostración`}/>}<div className="flex flex-wrap gap-2"><button className="button-outline" onClick={printPage}><Printer size={15}/>Imprimir OT</button><button className="button-outline" onClick={()=>toast.info('En la demostración no se envían mensajes de WhatsApp.')}><MessageCircle size={15}/>Enviar por WhatsApp</button><Link to="/procesos" className="button-primary">Ir al tablero<ArrowRight size={15}/></Link></div></Modal>
 </>;
}
