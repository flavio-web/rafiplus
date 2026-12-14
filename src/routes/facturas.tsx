import {createFileRoute} from '@tanstack/react-router';
import {OrderCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/facturas')({head:()=>({meta:[{title:'Facturas electrónicas · RafiPlus'},{name:'description',content:'Facturas electrónicas de tu taller en RafiPlus.'},{property:'og:title',content:'Facturas electrónicas · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <OrderCollection title="Facturas electrónicas" description="Gestiona facturas electrónicas de tu empresa en un solo lugar."/>;}
