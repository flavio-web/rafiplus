import {createFileRoute} from '@tanstack/react-router';
import {Kardex} from '@/components/rafiplus/inventory';
export const Route=createFileRoute('/kardex')({head:()=>({meta:[{title:'Kardex / Movimientos · RafiPlus'},{name:'description',content:'Kardex / Movimientos de tu taller en RafiPlus.'},{property:'og:title',content:'Kardex / Movimientos · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <Kardex/>;}
