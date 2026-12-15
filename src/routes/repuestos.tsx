import {createFileRoute} from '@tanstack/react-router';
import {PartRequests} from '@/components/rafiplus/quotes';
export const Route=createFileRoute('/repuestos')({head:()=>({meta:[{title:'Repuestos · RafiPlus'},{name:'description',content:'Repuestos de tu taller en RafiPlus.'},{property:'og:title',content:'Repuestos · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <PartRequests/>;}
