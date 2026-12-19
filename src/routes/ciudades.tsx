import {createFileRoute} from '@tanstack/react-router';
import {CitiesAdmin} from '@/components/rafiplus/cities';
export const Route=createFileRoute('/ciudades')({head:()=>({meta:[{title:'Ciudades · RafiPlus'},{name:'description',content:'Catálogo de ciudades para el administrador de RafiPlus.'},{property:'og:title',content:'Ciudades · RafiPlus'},{property:'og:description',content:'Registra, edita y elimina ciudades de la plataforma.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <CitiesAdmin/>;}