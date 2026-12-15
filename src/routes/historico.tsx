import {createFileRoute} from '@tanstack/react-router';
import {OrderHistory} from '@/components/rafiplus/people';
export const Route=createFileRoute('/historico')({head:()=>({meta:[{title:'Histórico · RafiPlus'},{name:'description',content:'Histórico de tu taller en RafiPlus.'},{property:'og:title',content:'Histórico · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <OrderHistory/>;}
