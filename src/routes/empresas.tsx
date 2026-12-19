import {createFileRoute} from '@tanstack/react-router';
import {CompaniesAdmin} from '@/components/rafiplus/companies';
export const Route=createFileRoute('/empresas')({head:()=>({meta:[{title:'Empresas · RafiPlus'},{name:'description',content:'Administración de las empresas registradas en RafiPlus.'},{property:'og:title',content:'Empresas · RafiPlus'},{property:'og:description',content:'Registro y control de los talleres de la plataforma.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <CompaniesAdmin/>;}
