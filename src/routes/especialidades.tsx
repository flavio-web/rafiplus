import {createFileRoute} from '@tanstack/react-router';
import {TeamCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/especialidades')({head:()=>({meta:[{title:'Especialidades · RafiPlus'},{name:'description',content:'Especialidades de tu taller en RafiPlus.'},{property:'og:title',content:'Especialidades · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <TeamCollection title="Especialidades"/>;}
