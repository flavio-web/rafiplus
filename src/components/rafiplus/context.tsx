import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {toast} from 'sonner';
import {companies,companyAppointments,type Company} from './data';
type Theme = 'light'|'dark'|'system';
interface AppState {company:Company;setCompany:(id:string)=>void;theme:Theme;setTheme:(theme:Theme)=>void;checkedIn:string[];checkIn:(id:string)=>void;ready:boolean}
const Context=createContext<AppState|null>(null);
export function RafiProvider({children}:{children:ReactNode}) {
 const [company,setActive]=useState(companies[0]!); const [theme,setThemeState]=useState<Theme>('light'); const [ready,setReady]=useState(false); const [checkedIn,setCheckedIn]=useState<string[]>([]);
 useEffect(()=>{ const saved=localStorage.getItem('rafiplus-theme'); if(saved==='dark'||saved==='light'||saved==='system')setThemeState(saved);setReady(true);},[]);
 useEffect(()=>{if(!ready)return;const media=window.matchMedia('(prefers-color-scheme: dark)');const apply=()=>document.documentElement.classList.toggle('dark',theme==='dark'||(theme==='system'&&media.matches));apply();media.addEventListener('change',apply);localStorage.setItem('rafiplus-theme',theme);return()=>media.removeEventListener('change',apply);},[theme,ready]);
 const setCompany=(id:string)=>{const next=companies.find(c=>c.id===id);if(next){setActive(next);toast.success(`Ahora estás en ${next.name} – ${next.branch}`);}};
 const checkIn=(id:string)=>{if(!companyAppointments(company.id).some(a=>a.id===id))return;setCheckedIn(prev=>prev.includes(id)?prev:[...prev,id]);toast.success('Check-in realizado. El vehículo está en sala.');};
 return <Context.Provider value={{company,setCompany,theme,setTheme:setThemeState,checkedIn,checkIn,ready}}>{children}</Context.Provider>;
}
export function useRafi(){const ctx=useContext(Context);if(!ctx)throw new Error('RafiProvider requerido');return ctx;}
