import {createFileRoute} from '@tanstack/react-router';
import {OrderCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/anticipos')({head:()=>({meta:[{title:'Anticipos · RafiPlus'},{name:'description',content:'Anticipos de tu taller en RafiPlus.'},{property:'og:title',content:'Anticipos · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <OrderCollection title="Anticipos" description="Gestiona anticipos de tu empresa en un solo lugar."/>;}
