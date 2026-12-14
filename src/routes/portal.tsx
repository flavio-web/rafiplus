import {createFileRoute} from '@tanstack/react-router';
import {PortalPage} from '@/components/rafiplus/experiences';
export const Route=createFileRoute('/portal')({validateSearch:(s:Record<string,unknown>):{tab?:string}=>({...(typeof s['tab']==='string'?{tab:s['tab']}:{})}),head:()=>({meta:[{title:'Mis vehículos · RafiPlus'},{name:'description',content:'Mis vehículos en RafiPlus.'},{property:'og:title',content:'Mis vehículos · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){const {tab}=Route.useSearch();const navigate=Route.useNavigate();return <PortalPage tab={tab??"Mis vehículos"} onTab={tab=>navigate({search:{tab}})}/>;}
