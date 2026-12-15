import {createFileRoute} from '@tanstack/react-router';
import {Quotes} from '@/components/rafiplus/quotes';
export const Route=createFileRoute('/cotizaciones')({head:()=>({meta:[{title:'Cotizaciones · RafiPlus'},{name:'description',content:'Cotizaciones de tu taller en RafiPlus.'},{property:'og:title',content:'Cotizaciones · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <Quotes/>;}
