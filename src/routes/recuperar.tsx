import {createFileRoute} from '@tanstack/react-router';
import {LoginPage} from '@/components/rafiplus/experiences';
export const Route=createFileRoute('/recuperar')({head:()=>({meta:[{title:'Recuperar contraseña · RafiPlus'},{name:'description',content:'Recuperar contraseña en RafiPlus.'},{property:'og:title',content:'Recuperar contraseña · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <LoginPage mode="recover"/>;}
