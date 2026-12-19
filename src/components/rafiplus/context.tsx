import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {toast} from 'sonner';
import {cities as seedCities,cityError,upsertCity,type City,type CityInput} from './data';
import {appUsers,seedCompanyUsers,companyUserError,upsertCompanyUser,type CompanyUser,type CompanyUserInput,type AppUser,companies,companyCategories as seedCategories,nextCategoryId,appointments as seedAppointments,orders as seedOrders,quotes as seedQuotes,vehicles as seedVehicles,customers as seedCustomers,inventoryItems as seedItems,technicians as seedTechnicians,skills as seedSkills,stockMovements as seedMovements,invoices as seedInvoices,type Company,type Vehicle,type Customer,type Appointment,type WorkOrder,type Quote,type InventoryItem,type StockMovement,type Invoice,type Technician,type Skill,type CompanyCategory} from './data';
type Theme = 'light'|'dark'|'system';
interface AppState {
 cities:City[];saveCity:(input:CityInput)=>string;removeCity:(id:number)=>void;
 userList:AppUser[];companyUsers:CompanyUser[];saveCompanyUser:(input:CompanyUserInput)=>string;saveAppUser:(user:AppUser)=>void;
 company:Company;setCompany:(id:string)=>void;
 /** Empresas de la plataforma: las administra el SUPER_ADMIN; al editar una principal, sus sucursales heredan nombre, razón social y RUC. */
 companyList:Company[];saveCompany:(company:Company)=>void;
 /** Categorías de empresas (SUPER_ADMIN): sin id se crea; al renombrar o eliminar se actualiza en cada empresa. */
 categories:CompanyCategory[];saveCategory:(category:{id?:number;name:string})=>void;removeCategory:(id:number)=>void;theme:Theme;setTheme:(theme:Theme)=>void;checkedIn:string[];checkIn:(id:string)=>void;ready:boolean;
 /** Registros de la sesión de demostración: viven en memoria y se pierden al recargar. */
 orders:WorkOrder[];updateOrder:(id:string,patch:Partial<WorkOrder>)=>void;addOrder:(order:WorkOrder)=>void;
 quotes:Quote[];updateQuote:(id:string,patch:Partial<Quote>)=>void;addQuote:(quote:Quote)=>void;
 appts:Appointment[];updateAppt:(id:string,patch:Partial<Appointment>)=>void;addAppt:(appt:Appointment)=>void;
 items:InventoryItem[];saveItem:(item:InventoryItem)=>void;
 movements:StockMovement[];addMovement:(movement:StockMovement)=>void;
 vehicles:Vehicle[];saveVehicle:(vehicle:Vehicle)=>void;customers:Customer[];addCustomer:(customer:Customer)=>void;
 /** Equipo y habilidades: al renombrar o eliminar una habilidad se actualiza en cada técnico. */
 technicians:Technician[];saveTechnician:(technician:Technician)=>void;skills:Skill[];saveSkill:(skill:Skill)=>void;removeSkill:(id:string)=>void;
 invoices:Invoice[];updateInvoice:(id:string,patch:Partial<Invoice>)=>void;addInvoice:(invoice:Invoice)=>void;
}
const Context=createContext<AppState|null>(null);
function patchById<T extends {id:string}>(list:T[],id:string,patch:Partial<T>){return list.map(x=>x.id===id?{...x,...patch}:x);}
export function RafiProvider({children}:{children:ReactNode}) {
 const [cities,setCities]=useState(seedCities);
 const [rawUsers,setRawUsers]=useState(appUsers);const [companyUsers,setCompanyUsers]=useState(()=>seedCompanyUsers(appUsers));const userList=rawUsers.map(u=>({...u,companies:companyUsers.filter(x=>x.userId===u.id&&x.isActive).map(x=>x.companyId)}));
 const [companyList,setCompanyList]=useState(companies); const [categories,setCategories]=useState(seedCategories); const [activeId,setActive]=useState(companies[0]!.id); const company=companyList.find(c=>c.id===activeId)??companyList[0]!; const [theme,setThemeState]=useState<Theme>('light'); const [ready,setReady]=useState(false); const [checkedIn,setCheckedIn]=useState<string[]>([]);
 const [orders,setOrders]=useState(seedOrders); const [quotes,setQuotes]=useState(seedQuotes); const [appts,setAppts]=useState(seedAppointments); const [items,setItems]=useState(seedItems); const [movements,setMovements]=useState(seedMovements); const [invoices,setInvoices]=useState(seedInvoices); const [vehicles,setVehicles]=useState(seedVehicles); const [customers,setCustomers]=useState(seedCustomers); const [technicians,setTechnicians]=useState(seedTechnicians); const [skills,setSkills]=useState(seedSkills);
 useEffect(()=>{ const saved=localStorage.getItem('rafiplus-theme'); if(saved==='dark'||saved==='light'||saved==='system')setThemeState(saved);setReady(true);},[]);
 useEffect(()=>{if(!ready)return;const media=window.matchMedia('(prefers-color-scheme: dark)');const apply=()=>document.documentElement.classList.toggle('dark',theme==='dark'||(theme==='system'&&media.matches));apply();media.addEventListener('change',apply);localStorage.setItem('rafiplus-theme',theme);return()=>media.removeEventListener('change',apply);},[theme,ready]);
 const setCompany=(id:string)=>{const next=companyList.find(c=>c.id===id&&c.active);if(next){setActive(next.id);toast.success(`Ahora estás en ${next.name} – ${next.branch}`);}};
 const checkIn=(id:string)=>{if(!appts.some(a=>a.id===id&&a.companyId===company.id))return;setCheckedIn(prev=>prev.includes(id)?prev:[...prev,id]);setAppts(prev=>patchById(prev,id,{status:'En sala'}));toast.success('Check-in realizado. El vehículo está en sala.');};
 const saveCompany=(c:Company)=>setCompanyList(prev=>(prev.some(x=>x.id===c.id)?patchById(prev,c.id,c):[...prev,c]).map(x=>x.parentId===c.id?{...x,name:c.name,legalName:c.legalName,ruc:c.ruc,initials:c.initials}:x));
 const saveCategory=({id,name}:{id?:number;name:string})=>{const now=new Date().toISOString();const clean=name.trim();const old=categories.find(c=>c.id===id);
  if(old&&old.name!==clean)setCompanyList(prev=>prev.map(c=>({...c,categories:c.categories.map(x=>x===old.name?clean:x)})));
  setCategories(prev=>old?prev.map(c=>c.id===old.id?{...c,name:clean,updatedAt:now}:c):[...prev,{id:nextCategoryId(prev),name:clean,createdAt:now,updatedAt:now}]);};
 const removeCategory=(id:number)=>{const old=categories.find(c=>c.id===id);if(!old)return;setCompanyList(prev=>prev.map(c=>({...c,categories:c.categories.filter(x=>x!==old.name)})));setCategories(prev=>prev.filter(c=>c.id!==id));};
 const saveCompanyUser=(input:CompanyUserInput)=>{const error=companyUserError(input,companyUsers,companyList,rawUsers);if(error)return error;setCompanyUsers(prev=>upsertCompanyUser(prev,input,new Date().toISOString()));return '';};
 const saveAppUser=(user:AppUser)=>{const isNew=!rawUsers.some(u=>u.id===user.id);setRawUsers(prev=>prev.some(u=>u.id===user.id)?patchById(prev,user.id,user):[...prev,user]);if(isNew)setCompanyUsers(prev=>user.companies.reduce((list,companyId)=>upsertCompanyUser(list,{companyId,userId:user.id,isActive:true,joinedAt:null,leftAt:null},new Date().toISOString()),prev));};
 const saveCity=(input:CityInput)=>{const error=cityError(input,cities);if(error)return error;setCities(prev=>upsertCity(prev,input,new Date().toISOString()));return '';};
 const value:AppState={cities,saveCity,removeCity:id=>setCities(prev=>prev.filter(c=>c.id!==id)),userList,companyUsers,saveCompanyUser,saveAppUser,company,setCompany,companyList,saveCompany,categories,saveCategory,removeCategory,theme,setTheme:setThemeState,checkedIn,checkIn,ready,
  orders,updateOrder:(id,patch)=>setOrders(prev=>patchById(prev,id,patch)),addOrder:order=>setOrders(prev=>[order,...prev]),
  quotes,updateQuote:(id,patch)=>setQuotes(prev=>patchById(prev,id,patch)),addQuote:quote=>setQuotes(prev=>[quote,...prev]),
  appts,updateAppt:(id,patch)=>setAppts(prev=>patchById(prev,id,patch)),addAppt:appt=>setAppts(prev=>[...prev,appt]),
  items,saveItem:item=>setItems(prev=>prev.some(i=>i.id===item.id)?patchById(prev,item.id,item):[item,...prev]),
  movements,addMovement:movement=>setMovements(prev=>[movement,...prev]),
  vehicles,saveVehicle:vehicle=>setVehicles(prev=>prev.some(x=>x.id===vehicle.id)?patchById(prev,vehicle.id,vehicle):[vehicle,...prev]),customers,addCustomer:customer=>setCustomers(prev=>[customer,...prev]),
  technicians,saveTechnician:t=>setTechnicians(prev=>prev.some(x=>x.id===t.id)?patchById(prev,t.id,t):[...prev,t]),
  skills,saveSkill:skill=>{const old=skills.find(x=>x.id===skill.id);if(old&&old.name!==skill.name)setTechnicians(prev=>prev.map(t=>({...t,specialties:t.specialties.map(x=>x===old.name?skill.name:x)})));setSkills(prev=>old?patchById(prev,skill.id,skill):[...prev,skill]);},
  removeSkill:id=>{const old=skills.find(x=>x.id===id);if(!old)return;setTechnicians(prev=>prev.map(t=>({...t,specialties:t.specialties.filter(x=>x!==old.name)})));setSkills(prev=>prev.filter(x=>x.id!==id));},
  invoices,updateInvoice:(id,patch)=>setInvoices(prev=>patchById(prev,id,patch)),addInvoice:invoice=>setInvoices(prev=>[invoice,...prev]),
 };
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useRafi(){const ctx=useContext(Context);if(!ctx)throw new Error('RafiProvider requerido');return ctx;}
