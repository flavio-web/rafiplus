import {createFileRoute} from '@tanstack/react-router';
import {LoginPage} from '@/components/rafiplus/experiences';
export const Route=createFileRoute('/login')({head:()=>({meta:[{title:'Iniciar sesión · RafiPlus'},{name:'description',content:'Iniciar sesión en RafiPlus.'},{property:'og:title',content:'Iniciar sesión · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <LoginPage/>;}
