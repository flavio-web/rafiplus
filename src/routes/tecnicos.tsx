import {createFileRoute} from '@tanstack/react-router';
import {TeamCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/tecnicos')({head:()=>({meta:[{title:'Técnicos · RafiPlus'},{name:'description',content:'Técnicos de tu taller en RafiPlus.'},{property:'og:title',content:'Técnicos · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <TeamCollection title="Técnicos"/>;}
