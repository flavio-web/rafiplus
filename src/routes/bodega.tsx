import {createFileRoute} from '@tanstack/react-router';
import {Warehouse} from '@/components/rafiplus/inventory';
export const Route=createFileRoute('/bodega')({head:()=>({meta:[{title:'Bodega · RafiPlus'},{name:'description',content:'Bodega de tu taller en RafiPlus.'},{property:'og:title',content:'Bodega · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <Warehouse/>;}
