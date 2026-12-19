import {createFileRoute} from '@tanstack/react-router';
import {CompanyCategories} from '@/components/rafiplus/companies';
export const Route=createFileRoute('/categorias-empresa')({head:()=>({meta:[{title:'Categorías de empresas · RafiPlus'},{name:'description',content:'Catálogo de categorías para clasificar las empresas registradas en RafiPlus.'},{property:'og:title',content:'Categorías de empresas · RafiPlus'},{property:'og:description',content:'Crea, edita y elimina las categorías de los talleres de la plataforma.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <CompanyCategories/>;}
