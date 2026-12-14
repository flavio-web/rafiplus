import {createFileRoute} from '@tanstack/react-router';
import {OrderCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/cobros')({head:()=>({meta:[{title:'Cobros · RafiPlus'},{name:'description',content:'Cobros de tu taller en RafiPlus.'},{property:'og:title',content:'Cobros · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <OrderCollection title="Cobros" description="Gestiona cobros de tu empresa en un solo lugar."/>;}
