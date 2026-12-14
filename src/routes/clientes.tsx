import {createFileRoute} from '@tanstack/react-router';
import {ClientCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/clientes')({head:()=>({meta:[{title:'Clientes · RafiPlus'},{name:'description',content:'Clientes de tu taller en RafiPlus.'},{property:'og:title',content:'Clientes · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <ClientCollection/>;}
