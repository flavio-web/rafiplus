export interface Company { id: string; name: string; branch: string; city: string; initials: string; parentId: string | null }
export interface Vehicle { id: string; plate: string; brand: string; model: string; year: number; km: number; owner: string }
export interface WorkOrder { id: string; companyId: string; vehicle: Vehicle; status: string; technician: string; priority: string; service: string }
export interface Appointment { id: string; companyId: string; time: string; customer: string; plate: string; vehicle: string; service: string; status: string; code: string }
export const companies: Company[] = [
 { id:'motor', name:'MOTOR PRO', branch:'Sucursal Norte', city:'Quito', initials:'MP', parentId:null },
 { id:'sur', name:'MOTOR PRO', branch:'Sucursal Sur', city:'Quito', initials:'MP', parentId:'motor' },
 { id:'auto', name:'AUTOSERVICIO DEL PACÍFICO', branch:'Matriz', city:'Guayaquil', initials:'AP', parentId:null },
];
export const vehicles: Vehicle[] = [
 {id:'v1',plate:'PBX5678',brand:'Chevrolet',model:'Tracker',year:2022,km:42600,owner:'María Fernanda López'},
 {id:'v2',plate:'PCE2341',brand:'Kia',model:'Sportage',year:2021,km:65800,owner:'Carlos Andrade'},
 {id:'v3',plate:'PCD9082',brand:'Toyota',model:'Hilux',year:2023,km:30200,owner:'Diego Villacís'},
 {id:'v4',plate:'GSA4512',brand:'Hyundai',model:'Tucson',year:2020,km:89400,owner:'Andrea Vásquez'},
 {id:'v5',plate:'PBA7823',brand:'Nissan',model:'Qashqai',year:2022,km:51200,owner:'José Luis Torres'},
 {id:'v6',plate:'ABC6321',brand:'Great Wall',model:'Wingle 7',year:2023,km:28400,owner:'Sofía Moreno'},
];
export const statuses = ['Agendado','Recepcionado','Diagnóstico','Esperando aprobación','Mantenimiento','Control de calidad','Limpieza y pre-entrega','Facturación'];
export const orders: WorkOrder[] = Array.from({length:75},(_,i)=>({id:`OT-${String(1042+i).padStart(4,'0')}`,companyId:companies[Math.floor(i/25)]?.id ?? 'motor', vehicle:vehicles[i%vehicles.length]!,status:statuses[i%8]!,technician:['Andrés Pérez','Miguel Salazar','Luis Cárdenas'][i%3]!,priority:i%5===0?'Alta':'Normal',service:i%2===0?'Mantenimiento preventivo':'Diagnóstico general'}));
export const appointments: Appointment[] = companies.flatMap((c,ci)=>vehicles.slice(0,5).map((v,i)=>({id:`${c.id}-${i}`,companyId:c.id,time:['08:30','09:00','09:30','10:00','10:30'][i]!,customer:v.owner,plate:v.plate,vehicle:`${v.brand} ${v.model}`,service:['Cambio de aceite','Mantenimiento 60.000 km','Revisión de frenos','Diagnóstico general','Alineación y balanceo'][i]!,status:i===0?'En sala':i===3?'Pendiente':'Confirmada',code:String(482631+ci*100+i)})));
export function companyOrders(companyId:string) { return orders.filter(o=>o.companyId===companyId); }
export function companyAppointments(companyId:string) { return appointments.filter(a=>a.companyId===companyId); }
export function currency(value:number) { return `$ ${new Intl.NumberFormat('es-EC',{minimumFractionDigits:2,maximumFractionDigits:2}).format(value)}`; }
export const technicians = [{name:'Andrés Pérez',initials:'AP',specialty:'Mecánica general',hours:124,goal:160,closed:18},{name:'Miguel Salazar',initials:'MS',specialty:'Diagnóstico electrónico',hours:112,goal:160,closed:15},{name:'Luis Cárdenas',initials:'LC',specialty:'Lubricación y frenos',hours:136,goal:160,closed:22}];
