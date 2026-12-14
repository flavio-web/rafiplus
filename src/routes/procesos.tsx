import {createFileRoute} from '@tanstack/react-router';
import {Processes} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/procesos')({head:()=>({meta:[{title:'Tablero de procesos · RafiPlus'},{name:'description',content:'Tablero de procesos de tu taller en RafiPlus.'},{property:'og:title',content:'Tablero de procesos · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <Processes/>;}
