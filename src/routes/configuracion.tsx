import {createFileRoute} from '@tanstack/react-router';
import {SettingsPage} from '@/components/rafiplus/settings';
export const Route=createFileRoute('/configuracion')({validateSearch:(s:Record<string,unknown>):{tab?:string}=>({...(typeof s['tab']==='string'?{tab:s['tab']}:{})}),head:()=>({meta:[{title:'Configuración · RafiPlus'},{name:'description',content:'Configuración en RafiPlus.'},{property:'og:title',content:'Configuración · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){const {tab}=Route.useSearch();const navigate=Route.useNavigate();return <SettingsPage tab={tab??"Datos"} onTab={tab=>navigate({search:{tab}})}/>;}
