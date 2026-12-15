import {useState} from 'react';
import {Plus,Printer,Send,Package,Check,X,Trash2,ThumbsUp,Truck} from 'lucide-react';
import {toast} from 'sonner';
import {PageHeading,PlateBadge,StatusBadge} from './shared';
import {currency,quoteTotals,unitPrice,quoteStatuses,partRequests,IVA,type Quote,type QuoteItem,type PartRequest} from './data';
import {useRafi} from './context';
import {DataTable,Modal,EmptyState,printPage,type Column} from './kit';

function QuoteDocument({quote}:{quote:Quote}){
 const {company,updateQuote}=useRafi();const editable=quote.status==='Borrador';const totals=quoteTotals(quote.items);
 const setItem=(index:number,patch:Partial<QuoteItem>)=>updateQuote(quote.id,{items:quote.items.map((it,i)=>i===index?{...it,...patch}:it)});
 const decide=(status:string,message:string)=>{updateQuote(quote.id,{status,decidedAt:'14/12/2026'});toast.success(message);};
 return <><article className="doc print-area">
  <header className="doc-header"><div className="flex items-center gap-3"><span className="company-avatar">{company.initials}</span><div><h3>{company.name}</h3><p>{company.legalName} · RUC {company.ruc}</p><p>{company.address} · {company.phone}</p></div></div><div className="text-right"><small>PROFORMA</small><strong>{quote.id}</strong><p>{quote.date}</p><StatusBadge status={quote.status}/></div></header>
  <div className="doc-parties"><div><small>Cliente</small><strong>{quote.customer}</strong></div><div><small>Vehículo</small><strong>{quote.vehicle}</strong></div><div><small>Placa</small><PlateBadge plate={quote.plate}/></div><div><small>Orden</small><strong>{quote.orderId}</strong></div></div>
  <div className="table-wrap"><table className="doc-table"><thead><tr><th>TIPO</th><th>DESCRIPCIÓN</th><th className="text-right">CANT.</th><th className="text-right">COSTO</th><th className="text-right">% GAN.</th><th className="text-right">UNIT. SIN IVA</th><th className="text-right">TOTAL CON IVA</th>{editable&&<th/>}</tr></thead>
   <tbody>{quote.items.map((it,i)=><tr key={i}><td>{editable?<select aria-label={`Tipo de la línea ${i+1}`} value={it.type} onChange={e=>setItem(i,{type:e.target.value as QuoteItem['type']})}><option>MO</option><option>RP</option><option>Terceros</option></select>:it.type}</td><td>{editable?<input aria-label={`Descripción de la línea ${i+1}`} value={it.description} onChange={e=>setItem(i,{description:e.target.value})}/>:it.description}</td>
    <td className="text-right">{editable?<input className="num" type="number" min={0} step={0.5} aria-label={`Cantidad de la línea ${i+1}`} value={it.qty} onChange={e=>setItem(i,{qty:Number(e.target.value)})}/>:it.qty}</td><td className="text-right">{editable?<input className="num" type="number" min={0} step={0.01} aria-label={`Costo de la línea ${i+1}`} value={it.cost} onChange={e=>setItem(i,{cost:Number(e.target.value)})}/>:currency(it.cost)}</td><td className="text-right">{editable?<input className="num" type="number" min={0} max={95} aria-label={`Ganancia de la línea ${i+1}`} value={it.margin} onChange={e=>setItem(i,{margin:Math.min(95,Number(e.target.value))})}/>:`${it.margin} %`}</td>
    <td className="text-right">{currency(unitPrice(it))}</td><td className="text-right"><strong>{currency(unitPrice(it)*it.qty*(1+IVA/100))}</strong></td>{editable&&<td><button className="icon-button" aria-label={`Quitar línea ${i+1}`} onClick={()=>updateQuote(quote.id,{items:quote.items.filter((_,x)=>x!==i)})}><Trash2 size={14}/></button></td>}</tr>)}</tbody></table></div>
  {editable&&<button className="link-button no-print" onClick={()=>updateQuote(quote.id,{items:[...quote.items,{type:'RP',description:'Nuevo ítem',qty:1,cost:0,margin:30}]})}><Plus size={14}/>Agregar línea</button>}
  <div className="doc-totals"><div><span>Subtotal</span><strong>{currency(totals.subtotal)}</strong></div><div><span>IVA {IVA} %</span><strong>{currency(totals.tax)}</strong></div><div className="grand"><span>Total</span><strong>{currency(totals.total)}</strong></div></div>
  <footer className="doc-footer"><p><strong>Validez:</strong> {quote.validDays} días desde la fecha de emisión.</p><p><strong>Condiciones:</strong> precios sujetos a disponibilidad de repuestos. La mano de obra tiene 90 días de garantía.</p>{quote.decidedAt&&<p><strong>Respuesta registrada:</strong> {quote.status} el {quote.decidedAt}.</p>}</footer>
 </article>
 <div className="flex flex-wrap gap-2 justify-end no-print">
  <button className="button-outline" onClick={printPage}><Printer size={15}/>Descargar PDF</button>
  {quote.status==='Borrador'&&<><button className="button-outline" onClick={()=>toast.success('Solicitud enviada a repuestos (demostración).')}><Package size={15}/>Enviar a repuestos</button><button className="button-primary" disabled={quote.items.length===0} onClick={()=>{updateQuote(quote.id,{status:'Enviada'});toast.success('Proforma marcada como enviada. En la demostración no se envía WhatsApp ni correo.');}}><Send size={15}/>Enviar al cliente</button></>}
  {quote.status==='Enviada'&&<button className="button-outline" onClick={()=>decide('Preaprobada','Proforma preaprobada por el cliente.')}><ThumbsUp size={15}/>Preaprobado por cliente</button>}
  {['Enviada','Preaprobada'].includes(quote.status)&&<><button className="button-outline" onClick={()=>decide('Rechazada','Proforma rechazada.')}><X size={15}/>Rechazar</button><button className="button-primary" onClick={()=>decide('Aprobada','Proforma aprobada. La orden puede continuar.')}><Check size={15}/>Aprobar</button></>}
 </div></>;
}

export function Quotes(){
 const {company,quotes,orders,addQuote}=useRafi();const [open,setOpen]=useState<string|null>(null);
 const list=quotes.filter(x=>x.companyId===company.id);const current=quotes.find(x=>x.id===open);
 const columns:Column<Quote>[]=[{header:'PROFORMA',cell:r=><div className="cell-stack"><strong>{r.id}</strong><small>{r.orderId}</small></div>,sort:r=>r.id},{header:'CLIENTE / VEHÍCULO',cell:r=><div className="cell-stack"><strong>{r.customer}</strong><small>{r.plate} · {r.vehicle}</small></div>,sort:r=>r.customer},{header:'FECHA',cell:r=>r.date,sort:r=>r.date},{header:'TOTAL',cell:r=><strong className="text-foreground">{currency(quoteTotals(r.items).total)}</strong>,sort:r=>quoteTotals(r.items).total,align:'right'},{header:'ESTADO',cell:r=><StatusBadge status={r.status}/>,sort:r=>quoteStatuses.indexOf(r.status)}];
 const create=()=>{const o=orders.find(x=>x.companyId===company.id&&!quotes.some(qq=>qq.orderId===x.id));if(!o){toast.info('Todas las órdenes de esta empresa ya tienen proforma.');return;}const id=`PRO-${String(Math.max(...quotes.map(x=>Number(x.id.slice(4))))+1).padStart(4,'0')}`;addQuote({id,companyId:company.id,orderId:o.id,customer:o.vehicle.owner,plate:o.vehicle.plate,vehicle:`${o.vehicle.brand} ${o.vehicle.model} · ${o.vehicle.year}`,status:'Borrador',date:'14/12/2026',validDays:15,items:[{type:'MO',description:'Mano de obra',qty:1,cost:17.5,margin:30}]});setOpen(id);};
 return <><PageHeading title="Cotizaciones / Proformas" description="Presupuestos claros que el cliente aprueba con confianza."><button className="button-primary" onClick={create}><Plus size={16}/>Nueva proforma</button></PageHeading>
  <DataTable rows={list} columns={columns} rowKey={r=>r.id} searchText={r=>`${r.id} ${r.customer} ${r.plate} ${r.orderId}`} filters={[{label:'Estado',get:r=>r.status}]} onRow={r=>setOpen(r.id)} searchPlaceholder="Buscar proforma, cliente o placa…"/>
  <Modal open={!!current} onClose={()=>setOpen(null)} title={`Proforma ${current?.id??''}`} wide>{current&&<QuoteDocument quote={current}/>}</Modal></>;
}

export function Approvals(){
 const {company,quotes,updateQuote}=useRafi();const [open,setOpen]=useState<string|null>(null);
 const pending=quotes.filter(x=>x.companyId===company.id&&['Enviada','Preaprobada'].includes(x.status));const current=quotes.find(x=>x.id===open);
 const decide=(q:Quote,status:string)=>{updateQuote(q.id,{status,decidedAt:'14/12/2026'});toast.success(`${q.id}: ${status.toLowerCase()}`);};
 return <><PageHeading title="Aprobaciones" description="Proformas que esperan la respuesta del cliente."/>
  {pending.length===0?<section className="panel"><EmptyState title="No hay aprobaciones pendientes" text="Cuando envíes una proforma al cliente aparecerá aquí hasta que responda."/></section>:
  <div className="approval-list">{pending.map(q=><article key={q.id} className="panel approval-card"><div className="flex items-center gap-3 flex-wrap"><PlateBadge plate={q.plate}/><div className="cell-stack"><strong>{q.customer}</strong><small>{q.vehicle} · {q.orderId}</small></div><StatusBadge status={q.status}/></div><ul>{q.items.map((it,i)=><li key={i}><span>{it.description}</span><span>{currency(unitPrice(it)*it.qty)}</span></li>)}</ul><div className="approval-footer"><div><small>Total con IVA · enviada el {q.date}</small><strong>{currency(quoteTotals(q.items).total)}</strong></div><div className="flex gap-2 flex-wrap"><button className="button-outline" onClick={()=>setOpen(q.id)}>Ver proforma</button><button className="button-outline" onClick={()=>decide(q,'Rechazada')}><X size={15}/>Rechazar</button><button className="button-primary" onClick={()=>decide(q,'Aprobada')}><Check size={15}/>Aprobar</button></div></div></article>)}</div>}
  <Modal open={!!current} onClose={()=>setOpen(null)} title={`Proforma ${current?.id??''}`} wide>{current&&<QuoteDocument quote={current}/>}</Modal></>;
}

export function PartRequests(){
 const {company}=useRafi();const [state,setState]=useState<Record<string,string>>({});
 const list=partRequests.filter(r=>r.companyId===company.id).map(r=>({...r,status:state[r.id]??r.status}));
 const next=(r:PartRequest)=>r.status==='Solicitado'?'En camino':'Recibido';
 const columns:Column<PartRequest>[]=[{header:'REPUESTO',cell:r=><div className="cell-stack"><strong>{r.part}</strong><small>Cantidad: {r.qty}</small></div>,sort:r=>r.part},{header:'ORDEN',cell:r=><div className="cell-stack"><strong>{r.orderId}</strong><small>{r.plate}</small></div>,sort:r=>r.orderId},{header:'PROVEEDOR',cell:r=>r.supplier,sort:r=>r.supplier},{header:'LLEGADA ESTIMADA',cell:r=>r.eta,sort:r=>r.eta},{header:'ESTADO',cell:r=><StatusBadge status={r.status}/>},{header:'ACCIÓN',cell:r=>r.status==='Recibido'?<span className="text-success inline-flex items-center gap-1"><Check size={14}/>En bodega</span>:<button className="check-in-button" onClick={()=>{setState({...state,[r.id]:next(r)});toast.success(`${r.part}: ${next(r).toLowerCase()}`);}}><Truck size={12} className="inline mr-1"/>Marcar «{next(r)}»</button>}];
 return <><PageHeading title="Repuestos" description="Solicitudes de repuestos que tus órdenes están esperando."/><DataTable rows={list} columns={columns} rowKey={r=>r.id} searchText={r=>`${r.part} ${r.orderId} ${r.plate} ${r.supplier}`} filters={[{label:'Estado',get:r=>r.status},{label:'Proveedor',get:r=>r.supplier}]} searchPlaceholder="Buscar repuesto, orden o proveedor…"/></>;
}
