import {createFileRoute} from '@tanstack/react-router';
import {InventoryCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/items')({head:()=>({meta:[{title:'Ítems · RafiPlus'},{name:'description',content:'Ítems de tu taller en RafiPlus.'},{property:'og:title',content:'Ítems · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <InventoryCollection title="Ítems"/>;}
