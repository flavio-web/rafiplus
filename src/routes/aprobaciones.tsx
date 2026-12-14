import {createFileRoute} from '@tanstack/react-router';
import {OrderCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/aprobaciones')({head:()=>({meta:[{title:'Aprobaciones · RafiPlus'},{name:'description',content:'Aprobaciones de tu taller en RafiPlus.'},{property:'og:title',content:'Aprobaciones · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <OrderCollection title="Aprobaciones" description="Gestiona aprobaciones de tu empresa en un solo lugar."/>;}
