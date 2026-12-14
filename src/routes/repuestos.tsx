import {createFileRoute} from '@tanstack/react-router';
import {OrderCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/repuestos')({head:()=>({meta:[{title:'Repuestos · RafiPlus'},{name:'description',content:'Repuestos de tu taller en RafiPlus.'},{property:'og:title',content:'Repuestos · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <OrderCollection title="Repuestos" description="Gestiona repuestos de tu empresa en un solo lugar."/>;}
