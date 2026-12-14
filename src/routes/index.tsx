import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/rafiplus/dashboard';
export const Route = createFileRoute('/')({
 validateSearch: (s:Record<string,unknown>):{range?:string}=>({...(typeof s['range']==='string'?{range:s['range']}:{})}),
 head:()=>({meta:[{title:'Inicio · RafiPlus'},{name:'description',content:'El pulso de tu taller: ventas, citas y órdenes en un solo lugar.'},{property:'og:title',content:'Inicio · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),
 component:Index,
});
function Index(){const {range}=Route.useSearch();const navigate=Route.useNavigate();return <Dashboard range={range==='week'?'week':'month'} onRange={v=>navigate({search:{range:v}})}/>;}
