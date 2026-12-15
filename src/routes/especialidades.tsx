import {createFileRoute} from '@tanstack/react-router';
import {Specialties} from '@/components/rafiplus/people';
export const Route=createFileRoute('/especialidades')({head:()=>({meta:[{title:'Habilidades · RafiPlus'},{name:'description',content:'Habilidades del equipo de tu taller en RafiPlus.'},{property:'og:title',content:'Habilidades · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <Specialties/>;}
