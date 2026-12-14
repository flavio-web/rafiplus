import {createFileRoute} from '@tanstack/react-router';
import {TrackingPage} from '@/components/rafiplus/experiences';
export const Route=createFileRoute('/seguimiento/$token')({head:()=>({meta:[{title:'Seguimiento de tu vehículo · RafiPlus'},{name:'description',content:'Sigue el mantenimiento de tu vehículo paso a paso.'},{property:'og:title',content:'Seguimiento · RafiPlus'},{property:'og:description',content:'Tu auto, en buenas manos.'},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},{name:'robots',content:'noindex,nofollow'}]}),component:Page});
function Page(){const {token}=Route.useParams();return <TrackingPage token={token}/>;}
