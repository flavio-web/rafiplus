import {createFileRoute} from '@tanstack/react-router';
import {Reception} from '@/components/rafiplus/reception';
export const Route=createFileRoute('/recepcion')({validateSearch:(s:Record<string,unknown>):{appointment?:string}=>({...(typeof s['appointment']==='string'?{appointment:s['appointment']}:{})}),head:()=>({meta:[{title:'Recepción · RafiPlus'},{name:'description',content:'Recepción en RafiPlus.'},{property:'og:title',content:'Recepción · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){const {appointment}=Route.useSearch();const navigate=Route.useNavigate();return <Reception {...(appointment?{appointment}:{})}/>;}
