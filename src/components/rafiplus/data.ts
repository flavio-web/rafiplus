export interface Company { id: string; name: string; branch: string; city: string; initials: string; parentId: string | null; ruc: string; legalName: string; address: string; phone: string; email: string; hours: string; distance: string; active: boolean; categories: string[] }
export interface Vehicle { id: string; plate: string; brand: string; model: string; year: number; km: number; owner: string; color: string; fuel: string; engine: string; vin: string; kind: string }
export interface Customer { id: string; name: string; idNumber: string; phone: string; email: string; city: string; address: string; balance: number }
export interface WorkOrder { id: string; companyId: string; vehicle: Vehicle; status: string; technician: string; technicians: string[]; priority: string; service: string; type: string; minutes: number; alerts: string[]; date: string; total: number }
export interface Appointment { id: string; companyId: string; date: string; time: string; customer: string; plate: string; vehicle: string; service: string; status: string; code: string; origin: string; description: string; oversold: boolean }
export interface QuoteItem { type: 'MO' | 'RP' | 'Terceros'; description: string; qty: number; cost: number; margin: number }
export interface Quote { id: string; companyId: string; orderId: string; customer: string; plate: string; vehicle: string; status: string; date: string; validDays: number; items: QuoteItem[]; decidedAt?: string }
export interface InventoryItem { id: string; code: string; barcode: string; name: string; group: string; brand: string; unit: string; cost: number; price: number; tax: number; stock: number; min: number; type: string; active: boolean }
export interface StockMovement { id: string; companyId: string; date: string; itemId: string; type: string; qty: number; reference: string; user: string }
export interface Invoice { id: string; companyId: string; number: string; orderId: string; customer: string; idNumber: string; date: string; total: number; status: string; accessKey: string; authorization: string; payment: string; retention: number; paid: number }
export interface Advance { id: string; companyId: string; customer: string; date: string; amount: number; method: string; applied: boolean }
export interface PartRequest { id: string; companyId: string; orderId: string; plate: string; part: string; qty: number; supplier: string; eta: string; status: string }
export interface Technician { id: string; idNumber: string; email: string; name: string; initials: string; specialty: string; specialties: string[]; companies: string[]; status: string; load: number; hours: number; goal: number; closed: number; phone: string }
export interface Skill { id: string; name: string; description: string }
export interface RegisteredPerson { idNumber: string; name: string; phone: string; email: string; source: string }
export interface AppUser { id: string; name: string; email: string; role: string; companies: string[]; status: string; lastAccess: string }

export const TODAY = '2026-12-14';
export const IVA = 15;
export const companies: Company[] = [
 { id:'motor', name:'MOTOR PRO', branch:'Sucursal Norte', city:'Quito', initials:'MP', parentId:null, ruc:'1792345678001', legalName:'Motor Pro Servicios Automotrices S.A.', address:'Av. Galo Plaza Lasso y Los Pinos, Quito', phone:'02 245 6789', email:'norte@motorpro.example', hours:'Lun–Vie 08:00–18:00 · Sáb 08:00–13:00', distance:'2,4 km', active:true, categories:['Lubricadora','Mecánica general'] },
 { id:'sur', name:'MOTOR PRO', branch:'Sucursal Sur', city:'Quito', initials:'MP', parentId:'motor', ruc:'1792345678001', legalName:'Motor Pro Servicios Automotrices S.A.', address:'Av. Maldonado S28-145, Quito', phone:'02 267 4411', email:'sur@motorpro.example', hours:'Lun–Vie 08:00–17:30', distance:'9,8 km', active:true, categories:['Lubricadora','Mecánica general'] },
 { id:'auto', name:'AUTOSERVICIO DEL PACÍFICO', branch:'Matriz', city:'Guayaquil', initials:'AP', parentId:null, ruc:'0992876543001', legalName:'Autoservicio del Pacífico Cía. Ltda.', address:'Av. Francisco de Orellana, Mz. 111, Guayaquil', phone:'04 268 3300', email:'info@autopacifico.example', hours:'Lun–Sáb 08:00–18:00', distance:'412 km', active:true, categories:['Mecánica general','Frenos y suspensión'] },
];
const v = (id:string,plate:string,brand:string,model:string,year:number,km:number,owner:string,color:string,fuel:string,engine:string,kind:string):Vehicle => ({id,plate,brand,model,year,km,owner,color,fuel,engine,kind,vin:`9BG${plate}${year}KT${String(km).padStart(6,'0')}`.slice(0,17)});
export const vehicles: Vehicle[] = [
 v('v1','PBX5678','Chevrolet','Tracker',2022,42600,'María Fernanda López','Blanco','Gasolina','1.2 Turbo','SUV'),
 v('v2','PCE2341','Kia','Sportage',2021,65800,'Carlos Andrade','Gris','Gasolina','2.0','SUV'),
 v('v3','PCD9082','Toyota','Hilux',2023,30200,'Diego Villacís','Plata','Diésel','2.4 TD','Camioneta'),
 v('v4','GSA4512','Hyundai','Tucson',2020,89400,'Andrea Vásquez','Negro','Gasolina','2.0','SUV'),
 v('v5','PBA7823','Nissan','Qashqai',2022,51200,'José Luis Torres','Rojo','Gasolina','2.0','SUV'),
 v('v6','ABC6321','Great Wall','Wingle 7',2023,28400,'Sofía Moreno','Blanco','Diésel','2.0 TD','Camioneta'),
];
export const customers: Customer[] = vehicles.map((x,i)=>({ id:`c${i+1}`, name:x.owner, idNumber:['1712345678','1709876543','1803456789','0912345678','1723456780','0104567891'][i]!, phone:`099${3245680+i*1371}`, email:i===3?'':`${x.owner.split(' ')[0]!.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}@correo.example`, city:['Quito','Quito','Ambato','Guayaquil','Quito','Cuenca'][i]!, address:['Av. Eloy Alfaro N45-12','Calle Bosmediano E12-40','Av. Cevallos 08-22','Urdesa Central, Calle 4ta','La Carolina, Av. Amazonas N34','Av. Solano 3-45'][i]!, balance:i===0?120:i===3?86.5:0 }));
export const statuses = ['Agendado','Recepcionado','Diagnóstico','Esperando aprobación','Mantenimiento','Control de calidad','Limpieza y pre-entrega','Facturación'];
export const skills: Skill[] = [
 {id:'s1',name:'Mecánica general',description:'Mantenimientos, motor y transmisión.'},
 {id:'s2',name:'Diagnóstico electrónico',description:'Escáner, sensores y testigos del tablero.'},
 {id:'s3',name:'Lubricación',description:'Cambios de aceite, filtros y fluidos.'},
 {id:'s4',name:'Frenos',description:'Pastillas, discos, tambores y líquido.'},
 {id:'s5',name:'Suspensión y dirección',description:'Amortiguadores, rótulas, alineación y balanceo.'},
 {id:'s6',name:'Aire acondicionado',description:'Carga de gas, fugas y compresores.'},
 {id:'s7',name:'Inyección diésel',description:'Bombas, inyectores y turbos.'},
 {id:'s8',name:'Electricidad',description:'Baterías, alternadores y cableado.'},
];
export const technicians: Technician[] = [
 {id:'t1',idNumber:'1715566778',email:'andres@motorpro.example',name:'Andrés Pérez',initials:'AP',specialty:'Mecánica general',specialties:['Mecánica general','Frenos','Suspensión y dirección'],companies:['motor','sur'],status:'Activo',load:4,hours:124,goal:160,closed:18,phone:'0987654321'},
 {id:'t2',idNumber:'1718899001',email:'miguel@motorpro.example',name:'Miguel Salazar',initials:'MS',specialty:'Diagnóstico electrónico',specialties:['Diagnóstico electrónico','Electricidad','Aire acondicionado'],companies:['motor','auto'],status:'Activo',load:3,hours:112,goal:160,closed:15,phone:'0991122334'},
 {id:'t3',idNumber:'1721122334',email:'luis@motorpro.example',name:'Luis Cárdenas',initials:'LC',specialty:'Lubricación y frenos',specialties:['Lubricación','Frenos'],companies:['motor'],status:'Activo',load:5,hours:136,goal:160,closed:22,phone:'0984455667'},
 {id:'t4',idNumber:'0915566778',email:'patricio@autopacifico.example',name:'Patricio Guamán',initials:'PG',specialty:'Inyección diésel',specialties:['Inyección diésel','Mecánica general'],companies:['sur','auto'],status:'De permiso',load:0,hours:88,goal:160,closed:9,phone:'0979988776'},
];
/** Personas con cuenta en RafiPlus que todavía no son técnicos ni clientes de un taller (datos de demostración). */
export const registeredPeople: Omit<RegisteredPerson,'source'>[] = [
 {idNumber:'1716677889',name:'Diego Tipán',phone:'0993344556',email:'diego@correo.example'},
 {idNumber:'0923344556',name:'Jorge Villacís',phone:'0981234987',email:'jorge@correo.example'},
];
/** Una orden puede tener varios técnicos: sin repetidos, y la etiqueta `technician` siempre refleja la lista. */
export function assignTechnicians(names:string[]):Pick<WorkOrder,'technician'|'technicians'> { const technicians=[...new Set(names.map(n=>n.trim()).filter(Boolean))]; return {technicians,technician:technicians.length?technicians.join(', '):'Sin asignar'}; }
/** Busca por cédula a alguien ya registrado en la app: primero técnicos, luego clientes y cuentas. */
export function findRegisteredPerson(idNumber:string,team:Technician[],clients:Customer[]):RegisteredPerson|undefined { const id=idNumber.trim(); if(!id)return undefined; const t=team.find(x=>x.idNumber===id); if(t)return {idNumber:id,name:t.name,phone:t.phone,email:t.email,source:'Técnico'}; const c=clients.find(x=>x.idNumber===id); if(c)return {idNumber:id,name:c.name,phone:c.phone,email:c.email,source:'Cliente'}; const u=registeredPeople.find(x=>x.idNumber===id); return u?{...u,source:'Usuario de RafiPlus'}:undefined; }
const plain=(text:string)=>text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
export function skillError(name:string,list:Skill[],currentId?:string) { if(!name.trim())return 'Escribe el nombre de la habilidad.'; if(list.some(x=>x.id!==currentId&&plain(x.name)===plain(name)))return 'Ya existe una habilidad con ese nombre.'; return ''; }
const seedTechs=(i:number)=>{ const pool=technicians.filter(t=>t.companies.includes(companies[Math.floor(i/25)]?.id ?? 'motor')).map(t=>t.name); const first=pool[i%pool.length]; const second=pool[(i+1)%pool.length]; return assignTechnicians([...(first?[first]:[]),...(i%4===2&&second?[second]:[])]); };
const alertsFor = (i:number,status:string):string[] => [...(status==='Esperando aprobación'?['Proforma por responder']:[]),...(i%7===4?['Repuestos por llegar']:[])];
export const orders: WorkOrder[] = Array.from({length:75},(_,i)=>{ const status=i===0?'Mantenimiento':statuses[i%8]!; return {id:`OT-${String(1042+i).padStart(4,'0')}`,companyId:companies[Math.floor(i/25)]?.id ?? 'motor', vehicle:vehicles[i%vehicles.length]!,status,...seedTechs(i),priority:i%5===0?'Alta':i%4===1?'Media':'Normal',service:i%2===0?'Mantenimiento preventivo':'Diagnóstico general',type:i%2===0?'Preventivo':'Correctivo',minutes:35+(i*37)%260,alerts:alertsFor(i,status),date:`${String(14-(i%12)).padStart(2,'0')}/12/2026`,total:85+(i%8)*34.5}; });
const services = ['Cambio de aceite','Mantenimiento 60.000 km','Revisión de frenos','Diagnóstico general','Alineación y balanceo'];
const dayOf = (offset:number) => `2026-12-${String(14+offset).padStart(2,'0')}`;
export const appointments: Appointment[] = companies.flatMap((c,ci)=>[
 ...vehicles.slice(0,5).map((x,i)=>({id:`${c.id}-${i}`,companyId:c.id,date:TODAY,time:['08:30','09:00','09:30','10:00','10:30'][i]!,customer:x.owner,plate:x.plate,vehicle:`${x.brand} ${x.model}`,service:services[i]!,status:i===0?'En sala':i===3?'Pendiente':'Confirmada',code:String(482631+ci*100+i),origin:['App','Web','Teléfono','Presencial','App'][i]!,description:['Toca cambio de aceite, también revisar un ruido al frenar.','Mantenimiento de los 60 mil según el manual.','El pedal de freno se siente largo.','Se enciende el testigo del motor en frío.','El volante vibra sobre los 90 km/h.'][i]!,oversold:false})),
 ...Array.from({length:9},(_,i)=>{ const x=vehicles[(i+2)%vehicles.length]!; return {id:`${c.id}-w${i}`,companyId:c.id,date:dayOf(1+(i%5)),time:['08:30','10:00','11:30','14:00','15:30'][(i*2)%5]!,customer:x.owner,plate:x.plate,vehicle:`${x.brand} ${x.model}`,service:services[(i+1)%5]!,status:['Confirmada','Pendiente','Confirmada','Cancelada','Confirmada','Pendiente','No asistió','Confirmada','Cumplida'][i]!,code:String(482700+ci*100+i),origin:['Web','App','Teléfono'][i%3]!,description:'Servicio solicitado por el cliente al agendar.',oversold:i===4}; }),
]);
export function companyOrders(companyId:string) { return orders.filter(o=>o.companyId===companyId); }
export function companyAppointments(companyId:string) { return appointments.filter(a=>a.companyId===companyId); }
export function currency(value:number) { return `$ ${new Intl.NumberFormat('es-EC',{minimumFractionDigits:2,maximumFractionDigits:2}).format(value)}`; }
export function number(value:number) { return new Intl.NumberFormat('es-EC').format(value); }
export function initials(name:string) { return name.split(' ').slice(0,2).map(n=>n[0]).join(''); }
export function shortDate(iso:string) { const [y,m,d]=iso.split('-'); return `${d}/${m}/${y}`; }

/** Precio unitario sin IVA: la ganancia se calcula sobre la venta, no sobre el costo. */
export function unitPrice(item:Pick<QuoteItem,'cost'|'margin'>) { return item.margin>=100?item.cost:item.cost/(1-item.margin/100); }
export function quoteTotals(items:QuoteItem[], iva:number=IVA) { const subtotal=items.reduce((s,i)=>s+unitPrice(i)*i.qty,0); const tax=subtotal*iva/100; return {subtotal,tax,total:subtotal+tax}; }

export const appUsers: AppUser[] = [
 {id:'u1',name:'Flavio Román',email:'flavio@motorpro.example',role:'Propietario',companies:['motor','sur','auto'],status:'Activo',lastAccess:'14/12/2026 08:02'},
 {id:'u2',name:'Gabriela Mena',email:'gabriela@motorpro.example',role:'Administrador',companies:['motor','sur'],status:'Activo',lastAccess:'14/12/2026 07:48'},
 {id:'u3',name:'Ricardo Paz',email:'ricardo@motorpro.example',role:'Asesor de servicio',companies:['motor'],status:'Activo',lastAccess:'13/12/2026 17:31'},
 {id:'u4',name:'Andrés Pérez',email:'andres@motorpro.example',role:'Técnico',companies:['motor','sur'],status:'Activo',lastAccess:'14/12/2026 08:15'},
 {id:'u5',name:'Verónica Chiluisa',email:'veronica@motorpro.example',role:'Bodeguero',companies:['motor'],status:'Activo',lastAccess:'12/12/2026 16:05'},
 {id:'u6',name:'Daniela Ortiz',email:'daniela@autopacifico.example',role:'Cajero',companies:['auto'],status:'Invitado',lastAccess:'—'},
];
export const roles = ['Propietario','Administrador','Asesor de servicio','Técnico','Bodeguero','Cajero'];
export const permissions: {area:string;roles:string[]}[] = [
 {area:'Agenda y recepción',roles:['Propietario','Administrador','Asesor de servicio']},
 {area:'Tablero de procesos',roles:['Propietario','Administrador','Asesor de servicio','Técnico']},
 {area:'Cotizaciones y aprobaciones',roles:['Propietario','Administrador','Asesor de servicio']},
 {area:'Inventario y bodega',roles:['Propietario','Administrador','Bodeguero']},
 {area:'Facturación y cobros',roles:['Propietario','Administrador','Cajero']},
 {area:'Configuración de la empresa',roles:['Propietario','Administrador']},
];

export const inventoryGroups = ['Lubricantes','Filtros','Frenos','Refrigeración','Eléctrico','Servicios'];
const item = (n:number,name:string,group:string,brand:string,unit:string,cost:number,stock:number,min:number,type:string):InventoryItem => ({id:`i${n}`,code:`RP-${String(n).padStart(4,'0')}`,barcode:`78612340${String(1000+n*37)}`,name,group,brand,unit,cost,price:Math.round(cost/0.7*100)/100,tax:IVA,stock,min,type,active:n!==11});
export const inventoryItems: InventoryItem[] = [
 item(1,'Aceite Mobil Super 10W-30 (galón)','Lubricantes','Mobil','Galón',21.5,26,10,'Insumo'),
 item(2,'Filtro de aceite Chevrolet Tracker','Filtros','ACDelco','Unidad',6.2,2,6,'Repuesto'),
 item(3,'Pastillas de freno delanteras Kia Sportage','Frenos','Bosch','Juego',28.4,9,4,'Repuesto'),
 item(4,'Líquido de frenos DOT 4 (500 ml)','Frenos','Wagner','Unidad',5.1,18,8,'Insumo'),
 item(5,'Filtro de aire Toyota Hilux','Filtros','Toyota','Unidad',14.8,7,4,'Repuesto'),
 item(6,'Refrigerante concentrado (galón)','Refrigeración','Prestone','Galón',12.9,3,5,'Insumo'),
 item(7,'Batería 12V 60Ah','Eléctrico','Bosch','Unidad',78,5,3,'Repuesto'),
 item(8,'Bujía de iridio','Eléctrico','NGK','Unidad',7.4,32,12,'Repuesto'),
 item(9,'Aceite Castrol 5W-30 sintético (litro)','Lubricantes','Castrol','Litro',9.6,44,20,'Insumo'),
 item(10,'Filtro de combustible diésel','Filtros','Mann','Unidad',16.3,1,4,'Repuesto'),
 item(11,'Plumas limpiaparabrisas 22"','Eléctrico','Bosch','Par',8.2,0,4,'Repuesto'),
 item(12,'Alineación y balanceo','Servicios','—','Servicio',12,0,0,'Servicio'),
 item(13,'Hora de mano de obra','Servicios','—','Hora',17.5,0,0,'Servicio'),
 item(14,'Disco de freno ventilado Hyundai Tucson','Frenos','Brembo','Unidad',46.7,6,2,'Repuesto'),
];
/** Existencia de demostración por sucursal: la suma de las tres sucursales es la existencia total. */
export function branchStock(i:InventoryItem, companyId:string) { const first=Math.round(i.stock*0.5), second=Math.round(i.stock*0.2); return companyId==='motor'?first:companyId==='sur'?second:Math.max(0,i.stock-first-second); }
export const stockMovements: StockMovement[] = Array.from({length:42},(_,i)=>({id:`m${i+1}`,companyId:companies[i%3]!.id,date:`${String(14-(i%13)).padStart(2,'0')}/12/2026`,itemId:inventoryItems[(i*5)%11]!.id,type:i%4===0?'Entrada':i%9===5?'Ajuste':'Salida',qty:i%4===0?12+(i%3)*6:i%9===5?-1:1+(i%3),reference:i%4===0?`Compra FAC-${3300+i}`:i%9===5?'Conteo físico':`OT-${1042+(i*3)%70}`,user:['Verónica Chiluisa','Ricardo Paz','Gabriela Mena'][i%3]!}));

export const quoteStatuses = ['Borrador','Enviada','Preaprobada','Aprobada','Rechazada','Vencida'];
const quoteLines: QuoteItem[][] = [
 [{type:'MO',description:'Cambio de pastillas de freno delanteras',qty:1.5,cost:17.5,margin:30},{type:'RP',description:'Pastillas de freno delanteras',qty:1,cost:28.4,margin:30},{type:'RP',description:'Líquido de frenos DOT 4 (500 ml)',qty:2,cost:5.1,margin:30}],
 [{type:'MO',description:'Reemplazo de filtro de aire y limpieza de cuerpo de aceleración',qty:1,cost:17.5,margin:30},{type:'RP',description:'Filtro de aire',qty:1,cost:14.8,margin:30}],
 [{type:'MO',description:'Diagnóstico y cambio de batería',qty:0.5,cost:17.5,margin:30},{type:'RP',description:'Batería 12V 60Ah',qty:1,cost:78,margin:25},{type:'Terceros',description:'Rectificación de discos (torno externo)',qty:2,cost:15,margin:20}],
];
export const quotes: Quote[] = companies.flatMap((c,ci)=>Array.from({length:8},(_,i)=>{ const o=orders[ci*25+i]!; return {id:`PRO-${String(310+ci*20+i).padStart(4,'0')}`,companyId:c.id,orderId:o.id,customer:o.vehicle.owner,plate:o.vehicle.plate,vehicle:`${o.vehicle.brand} ${o.vehicle.model} · ${o.vehicle.year}`,status:['Enviada','Borrador','Preaprobada','Aprobada','Enviada','Rechazada','Vencida','Enviada'][i]!,date:`${String(14-i).padStart(2,'0')}/12/2026`,validDays:15,items:quoteLines[i%3]!}; }));

export const invoiceStatuses = ['Borrador','Firmada','Enviada al SRI','Autorizada','Rechazada','Anulada'];
export const paymentMethods = ['Efectivo','Tarjeta de crédito','Tarjeta de débito','Transferencia','Crédito 30 días'];
export function accessKey(seq:number, ruc:string) { return `14122026${'01'}${ruc}${'1'}001001${String(seq).padStart(9,'0')}${String(12345678+seq)}1${seq%10}`; }
export const invoices: Invoice[] = companies.flatMap((c,ci)=>Array.from({length:10},(_,i)=>{ const o=orders[ci*25+i+8]!; const status=['Autorizada','Autorizada','Enviada al SRI','Autorizada','Borrador','Firmada','Rechazada','Autorizada','Anulada','Autorizada'][i]!; const seq=109+i; const total=Math.round((o.total*1.15)*100)/100; return {id:`${c.id}-f${i}`,companyId:c.id,number:`001-001-${String(seq).padStart(9,'0')}`,orderId:o.id,customer:o.vehicle.owner,idNumber:customers.find(x=>x.name===o.vehicle.owner)?.idNumber ?? '9999999999',date:`${String(14-i).padStart(2,'0')}/12/2026`,total,status,accessKey:accessKey(seq,c.ruc),authorization:status==='Autorizada'?accessKey(seq,c.ruc):'',payment:paymentMethods[i%5]!,retention:i%4===3?Math.round(total*0.0175*100)/100:0,paid:status!=='Autorizada'?0:i%5===4?0:i%3===0?Math.round(total/2*100)/100:total}; }));
export const advances: Advance[] = companies.flatMap((c,ci)=>Array.from({length:4},(_,i)=>({id:`${c.id}-a${i}`,companyId:c.id,customer:vehicles[(i+ci)%6]!.owner,date:`${String(13-i*2).padStart(2,'0')}/12/2026`,amount:[50,120,80,200][i]!,method:paymentMethods[i%4]!,applied:i>1})));
export const partRequests: PartRequest[] = companies.flatMap((c,ci)=>Array.from({length:6},(_,i)=>{ const o=orders[ci*25+i*2+3]!; return {id:`${c.id}-r${i}`,companyId:c.id,orderId:o.id,plate:o.vehicle.plate,part:['Pastillas de freno delanteras','Filtro de combustible diésel','Disco de freno ventilado','Batería 12V 60Ah','Bomba de agua','Kit de embrague'][i]!,qty:[1,1,2,1,1,1][i]!,supplier:['Importadora Andina','Repuestos El Motor','AutoPartes Quito'][i%3]!,eta:`${String(14+(i%4)).padStart(2,'0')}/12/2026`,status:['Solicitado','En camino','En camino','Recibido','Solicitado','Recibido'][i]!}; }));

export const maintenanceRules = [
 {name:'Cambio de aceite y filtro',everyKm:5000,sinceKm:6200,hours:0.8,parts:'Aceite 10W-30, filtro de aceite'},
 {name:'Rotación de neumáticos',everyKm:10000,sinceKm:11400,hours:0.5,parts:'Sin repuestos'},
 {name:'Filtro de aire del motor',everyKm:20000,sinceKm:17800,hours:0.3,parts:'Filtro de aire'},
 {name:'Líquido de frenos',everyKm:40000,sinceKm:42600,hours:1,parts:'Líquido DOT 4 (1 L)'},
 {name:'Bujías',everyKm:40000,sinceKm:22000,hours:1.2,parts:'Juego de bujías'},
];
export const symptomHints: {match:RegExp;hint:string}[] = [
 {match:/fren|pedal|chill/i,hint:'Medir espesor de pastillas y discos; revisar nivel y humedad del líquido de frenos.'},
 {match:/testigo|check|motor|falla/i,hint:'Escanear códigos OBD-II y revisar datos congelados antes de borrar.'},
 {match:/vibr|volante|tiembla/i,hint:'Revisar balanceo, estado de neumáticos y terminales de dirección.'},
 {match:/ruido|golpe|son/i,hint:'Prueba de ruta con el cliente; revisar bases de amortiguador y bujes.'},
 {match:/calient|temper|refrig/i,hint:'Prueba de presión del sistema de enfriamiento y revisión del termostato.'},
 {match:/aire|a\/c|enfr/i,hint:'Medir presiones del A/C y revisar filtro de cabina.'},
];
/** Saldo por cobrar: el total menos la retención del cliente y lo ya cobrado. Solo las facturas autorizadas se cobran. */
export function invoiceBalance(i:Pick<Invoice,'total'|'retention'|'paid'|'status'>) { return i.status==='Autorizada'?Math.max(0,Math.round((i.total-i.retention-i.paid)*100)/100):0; }
/** Citas: cupos por horario y talleres entre los que el personal puede agendar (el propio y sus sucursales). */
export const SLOT_CAPACITY = 2;
export function slotsTaken(list:Pick<Appointment,'companyId'|'date'|'time'|'status'>[], companyId:string, date:string, time:string) { return list.filter(a=>a.companyId===companyId&&a.date===date&&a.time===time&&!['Cancelada','No asistió'].includes(a.status)).length; }
export function companyBranches(companyId:string, list:Company[]=companies) { const root=list.find(c=>c.id===companyId)?.parentId ?? companyId; return list.filter(c=>c.id===root||c.parentId===root); }

/** Correcciones de la ficha: la placa sigue siendo única y los valores numéricos deben ser válidos. */
export function vehicleEditError(vehicle:Vehicle,list:Vehicle[]):string {
 const plate=vehicle.plate.toUpperCase().replace(/[^A-Z0-9]/g,'');
 if(!/^[A-Z]{3}\d{3,4}$/.test(plate))return 'Escribe la placa con 3 letras y 3 o 4 números, por ejemplo PBX5678.';
 if(list.some(v=>v.id!==vehicle.id&&v.plate.toUpperCase().replace(/[^A-Z0-9]/g,'')===plate))return 'Ya existe otro vehículo con esa placa.';
 if(!vehicle.brand.trim()||!vehicle.model.trim())return 'Completa la marca y el modelo.';
 if(!Number.isInteger(vehicle.year)||vehicle.year<1950||vehicle.year>2027)return 'Escribe un año válido entre 1950 y 2027.';
 if(!Number.isInteger(vehicle.km)||vehicle.km<0)return 'Escribe un kilometraje válido, igual o mayor a cero.';
 return '';
}

/** Administración de la plataforma: una empresa inactiva no se puede elegir ni recibe citas; las sucursales comparten el RUC de su empresa principal. */
/** Categorías de empresas: catálogo de la plataforma. Las empresas guardan el nombre, por eso renombrar o eliminar se propaga desde RafiProvider. */
export interface CompanyCategory { id: number; name: string; createdAt: string; updatedAt: string }
export const companyCategories: CompanyCategory[] = [
 { id:1, name:'Lubricadora', createdAt:'2026-03-02T14:10:00Z', updatedAt:'2026-03-02T14:10:00Z' },
 { id:2, name:'Mecánica general', createdAt:'2026-03-02T14:12:00Z', updatedAt:'2026-08-19T20:35:00Z' },
 { id:3, name:'Frenos y suspensión', createdAt:'2026-03-02T14:15:00Z', updatedAt:'2026-03-02T14:15:00Z' },
 { id:4, name:'Electricidad', createdAt:'2026-04-11T16:40:00Z', updatedAt:'2026-04-11T16:40:00Z' },
 { id:5, name:'Enderezada y pintura', createdAt:'2026-06-23T15:05:00Z', updatedAt:'2026-10-07T21:20:00Z' },
 { id:6, name:'Llantas y alineación', createdAt:'2026-09-30T13:25:00Z', updatedAt:'2026-09-30T13:25:00Z' },
];
export const CATEGORY_NAME_MAX = 60;
export function categoryError(name:string,list:CompanyCategory[],currentId?:number) { if(!name.trim())return 'Escribe el nombre de la categoría.'; if(name.trim().length>CATEGORY_NAME_MAX)return `El nombre admite hasta ${CATEGORY_NAME_MAX} caracteres.`; if(list.some(x=>x.id!==currentId&&plain(x.name)===plain(name)))return 'Ya existe una categoría con ese nombre.'; return ''; }
export function nextCategoryId(list:CompanyCategory[]) { return list.reduce((max,c)=>Math.max(max,c.id),0)+1; }
/** Catálogo de ciudades del administrador; solo datos de demostración. */
export interface City { id:number; country:string; province:string|null; name:string; slug:string; created_at:string; updated_at:string }
export type CityInput=Pick<City,'country'|'province'|'name'|'slug'> & {id?:number};
export const cities:City[]=[
 {id:1,country:'Ecuador',province:'Pichincha',name:'Quito',slug:'quito',created_at:'2026-12-01T14:00:00Z',updated_at:'2026-12-01T14:00:00Z'},
 {id:2,country:'Ecuador',province:'Guayas',name:'Guayaquil',slug:'guayaquil',created_at:'2026-12-01T14:00:00Z',updated_at:'2026-12-01T14:00:00Z'},
 {id:3,country:'Ecuador',province:'Azuay',name:'Cuenca',slug:'cuenca',created_at:'2026-12-01T14:00:00Z',updated_at:'2026-12-01T14:00:00Z'},
];
export function citySlug(name:string):string {return plain(name).replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}
export function cityError(input:CityInput,list:City[]):string {
 if(!input.country.trim())return 'Escribe el país.';
 if(!input.name.trim())return 'Escribe el nombre de la ciudad.';
 if([input.country,input.province??'',input.name].some(s=>s.trim().length>100))return 'El país, la provincia y el nombre admiten hasta 100 caracteres.';
 if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug.trim())||input.slug.trim().length>100)return 'El slug debe tener hasta 100 caracteres: letras minúsculas, números y guiones entre palabras.';
 if(list.some(c=>c.id!==input.id&&c.slug===input.slug.trim()))return 'Ya existe una ciudad con ese slug.';
 if(list.some(c=>c.id!==input.id&&plain(c.country)===plain(input.country)&&plain(c.province??'')===plain(input.province??'')&&plain(c.name)===plain(input.name)))return 'Ya existe esa ciudad en el mismo país y provincia.';
 return '';
}
export function upsertCity(list:City[],input:CityInput,now:string):City[] {
 const old=list.find(c=>c.id===input.id);
 const city:City={id:old?.id??list.reduce((max,c)=>Math.max(max,c.id),0)+1,country:input.country.trim(),province:input.province?.trim()||null,name:input.name.trim(),slug:input.slug.trim(),created_at:old?.created_at??now,updated_at:now};
 return old?list.map(c=>c.id===old.id?city:c):[...list,city];
}
/** Fecha y hora en horario de Ecuador (UTC-5), igual en servidor y navegador. */
export function dateTime(iso:string) { const d=new Date(new Date(iso).getTime()-5*3600000); const p=(n:number)=>String(n).padStart(2,'0'); return `${p(d.getUTCDate())}/${p(d.getUTCMonth()+1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`; }
export function activeCompanies(list:Company[]) { return list.filter(c=>c.active); }
export function companyError(c:Company,list:Company[]):string {
 const flat=(t:string)=>t.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''); const root=(x:Company)=>x.parentId??x.id;
 if(!c.name.trim())return 'Escribe el nombre comercial.';
 if(!c.legalName.trim())return 'Escribe la razón social.';
 if(!/^\d{13}$/.test(c.ruc.trim()))return 'El RUC debe tener 13 dígitos.';
 if(list.some(x=>x.id!==c.id&&x.ruc===c.ruc.trim()&&root(x)!==root(c)))return 'Ya existe otra empresa registrada con ese RUC.';
 if(!c.branch.trim())return 'Escribe el nombre del establecimiento o sucursal.';
 if(list.some(x=>x.id!==c.id&&root(x)===root(c)&&flat(x.branch)===flat(c.branch)))return 'Esa empresa ya tiene una sucursal con ese nombre.';
 if(!c.city.trim())return 'Escribe la ciudad.';
 if(c.email.trim()&&!/^\S+@\S+\.\S+$/.test(c.email.trim()))return 'Escribe un correo válido.';
 return '';
}

/** CompanyUser: relación entre entidades existentes. Los ids de empresa y usuario conservan el formato del demo. */
export interface CompanyUser { id:number; companyId:string; userId:string; isActive:boolean; joinedAt:string|null; leftAt:string|null; createdAt:string; updatedAt:string }
export type CompanyUserInput = Pick<CompanyUser,'companyId'|'userId'|'isActive'|'joinedAt'|'leftAt'> & {id?:number};
export function seedCompanyUsers(users:AppUser[]):CompanyUser[] {
 let id=0;return users.flatMap(u=>u.companies.map(companyId=>({id:++id,companyId,userId:u.id,isActive:true,joinedAt:null,leftAt:null,createdAt:'2026-12-01T14:00:00Z',updatedAt:'2026-12-01T14:00:00Z'})));
}
export function companyUserError(input:CompanyUserInput,list:CompanyUser[],companies:Company[],users:AppUser[]):string {
 if(!companies.some(c=>c.id===input.companyId))return 'Selecciona una empresa registrada.';
 if(!users.some(u=>u.id===input.userId))return 'Selecciona un usuario registrado.';
 if(list.some(x=>x.id!==input.id&&x.companyId===input.companyId&&x.userId===input.userId))return 'Este usuario ya está vinculado a esta empresa. Edita o reactiva su vínculo.';
 if([input.joinedAt,input.leftAt].some(d=>d!==null&&!Number.isFinite(Date.parse(d))))return 'Escribe fechas válidas.';
 if(input.isActive&&input.leftAt!==null)return 'Un vínculo activo no debe tener fecha de salida.';
 if(input.joinedAt&&input.leftAt&&Date.parse(input.leftAt)<Date.parse(input.joinedAt))return 'La salida no puede ser anterior al ingreso.';
 return '';
}
export function upsertCompanyUser(list:CompanyUser[],input:CompanyUserInput,now:string):CompanyUser[] {
 const old=list.find(x=>x.id===input.id);
 const record:CompanyUser={...input,id:old?.id??list.reduce((max,x)=>Math.max(max,x.id),0)+1,createdAt:old?.createdAt??now,updatedAt:now};
 return old?list.map(x=>x.id===old.id?record:x):[...list,record];
}
export function companyUserState(member:CompanyUser,active:boolean,now:string):CompanyUserInput {
 return {...member,isActive:active,joinedAt:active?now:member.joinedAt,leftAt:active?null:now};
}
/** Fechas de formularios en Ecuador: no dependen de la zona horaria del dispositivo. */
export function companyUserDateInput(iso:string|null):string {return iso?new Date(Date.parse(iso)-5*3600000).toISOString().slice(0,16):'';}
export function companyUserDateValue(value:string):string|null {return value?`${value}:00-05:00`:null;}
