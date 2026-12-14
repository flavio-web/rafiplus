import {createFileRoute} from '@tanstack/react-router';
import {Agenda} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/agenda')({head:()=>({meta:[{title:'Agenda · RafiPlus'},{name:'description',content:'Agenda de tu taller en RafiPlus.'},{property:'og:title',content:'Agenda · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <Agenda/>;}
