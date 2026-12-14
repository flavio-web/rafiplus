import {createFileRoute} from '@tanstack/react-router';
import {LoginPage} from '@/components/rafiplus/experiences';
export const Route=createFileRoute('/registro')({head:()=>({meta:[{title:'Registra tu empresa · RafiPlus'},{name:'description',content:'Registra tu empresa en RafiPlus.'},{property:'og:title',content:'Registra tu empresa · RafiPlus'},{property:'og:description',content:'Tu taller, más conectado.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}),component:Page});
function Page(){return <LoginPage mode="register"/>;}
