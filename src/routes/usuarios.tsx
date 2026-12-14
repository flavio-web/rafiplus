import {createFileRoute} from '@tanstack/react-router';
import {TeamCollection} from '@/components/rafiplus/modules';
export const Route=createFileRoute('/usuarios')({head:()=>({meta:[{title:'Usuarios y roles · RafiPlus'},{name:'description',content:'Usuarios y roles de tu taller en RafiPlus.'},{property:'og:title',content:'Usuarios y roles · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <TeamCollection title="Usuarios y roles"/>;}
