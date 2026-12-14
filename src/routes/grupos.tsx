import {createFileRoute} from '@tanstack/react-router';
import {InventoryCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/grupos')({head:()=>({meta:[{title:'Grupos · RafiPlus'},{name:'description',content:'Grupos de tu taller en RafiPlus.'},{property:'og:title',content:'Grupos · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <InventoryCollection title="Grupos"/>;}
