import {createFileRoute} from '@tanstack/react-router';
import {BranchStock} from '@/components/rafiplus/inventory';
export const Route=createFileRoute('/stock')({head:()=>({meta:[{title:'Stock por sucursal · RafiPlus'},{name:'description',content:'Stock por sucursal de tu taller en RafiPlus.'},{property:'og:title',content:'Stock por sucursal · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <BranchStock/>;}
