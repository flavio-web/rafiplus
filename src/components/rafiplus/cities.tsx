import {useState} from 'react';
import {Plus,Pencil,Trash2,ShieldCheck} from 'lucide-react';
import {toast} from 'sonner';
import {useRafi} from './context';
import {citySlug,dateTime,type City,type CityInput} from './data';
import {PageHeading} from './shared';
import {Chip,DataTable,Modal,ConfirmDialog,type Column} from './kit';

export function CitiesAdmin(){
 const {cities,saveCity,removeCity}=useRafi();
 const [editing,setEditing]=useState<CityInput|null>(null);const [error,setError]=useState('');const [customSlug,setCustomSlug]=useState(false);const [deleting,setDeleting]=useState<City|null>(null);
 const current=cities.find(c=>c.id===editing?.id);const isNew=editing?.id===undefined;
 const open=(input:CityInput)=>{setEditing(input);setError('');setCustomSlug(input.id!==undefined);};
 const set=(patch:Partial<CityInput>)=>{if(editing){setEditing({...editing,...patch});setError('');}};
 const save=()=>{if(!editing)return;const problem=saveCity(editing);if(problem){setError(problem);return;}setEditing(null);toast.success(isNew?'Ciudad registrada. En la demostración no se guarda al recargar.':'Ciudad actualizada.');};
 const columns:Column<City>[]=[
  {header:'ID',cell:c=><strong>{c.id}</strong>,sort:c=>c.id},
  {header:'CIUDAD',cell:c=><div className="cell-stack"><strong>{c.name}</strong><small>{c.slug}</small></div>,sort:c=>c.name},
  {header:'PAÍS',cell:c=>c.country,sort:c=>c.country},
  {header:'PROVINCIA',cell:c=>c.province??'Sin provincia',sort:c=>c.province??''},
  {header:'CREADA',cell:c=>dateTime(c.created_at),sort:c=>c.created_at},
  {header:'ACTUALIZADA',cell:c=>dateTime(c.updated_at),sort:c=>c.updated_at},
  {header:'ACCIONES',align:'right',cell:c=><div className="row-actions"><button className="icon-button" aria-label={`Editar ciudad ${c.name}`} title="Editar" onClick={()=>open(c)}><Pencil size={15}/></button><button className="icon-button" aria-label={`Eliminar ciudad ${c.name}`} title="Eliminar" onClick={()=>setDeleting(c)}><Trash2 size={15}/></button></div>},
 ];
 return <><PageHeading title="Ciudades" description="Administra el catálogo de países, provincias y ciudades de la plataforma."><Chip tone="info"><ShieldCheck size={12} className="inline mr-1"/>ADMINISTRADOR</Chip><button className="button-primary" onClick={()=>open({country:'Ecuador',province:null,name:'',slug:''})}><Plus size={16}/>Nueva ciudad</button></PageHeading>
  <DataTable rows={cities} columns={columns} rowKey={c=>String(c.id)} searchText={c=>`${c.id} ${c.country} ${c.province??''} ${c.name} ${c.slug}`} searchPlaceholder="Buscar ciudad, país, provincia o slug…" filters={[{label:'País',get:c=>c.country},{label:'Provincia',get:c=>c.province??'Sin provincia'}]} emptyTitle={cities.length?'No encontramos ciudades':'Aún no hay ciudades'} emptyText={cities.length?'Prueba con otra búsqueda o quita los filtros.':'Registra la primera ciudad de la plataforma.'} toolbar={<span role="status" className="text-xs text-muted-foreground">{cities.length} {cities.length===1?'ciudad registrada':'ciudades registradas'}</span>}/>
  <p className="text-xs text-muted-foreground mt-4">Catálogo del administrador. Demostración: los cambios se pierden al recargar; el acceso exclusivo se habilitará con el inicio de sesión real.</p>
  <Modal open={!!editing} onClose={()=>setEditing(null)} title={isNew?'Nueva ciudad':'Editar ciudad'}>{editing&&<form className="space-y-4" noValidate onSubmit={e=>{e.preventDefault();save();}}>
   <div className="form-grid">
    <label className="field-label">País<input autoFocus value={editing.country} maxLength={100} onChange={e=>set({country:e.target.value})}/></label>
    <label className="field-label">Provincia (opcional)<input value={editing.province??''} maxLength={100} onChange={e=>set({province:e.target.value||null})} placeholder="Puedes dejarla vacía"/></label>
    <label className="field-label span-full">Nombre de la ciudad<input value={editing.name} maxLength={100} onChange={e=>set({name:e.target.value,...(!customSlug?{slug:citySlug(e.target.value)}:{})})} placeholder="Ej. Santo Domingo"/></label>
    <label className="field-label span-full">Slug<input value={editing.slug} maxLength={100} onChange={e=>{setCustomSlug(true);set({slug:e.target.value});}} placeholder="Ej. santo-domingo"/><small className="block mt-1 font-normal text-muted-foreground">Identificador sin espacios ni tildes. Se genera a partir del nombre y puedes ajustarlo; debe ser único.</small></label>
   </div>
   {current&&<p className="text-xs text-muted-foreground">ID {current.id} · Creada el {dateTime(current.created_at)} · Actualizada el {dateTime(current.updated_at)}</p>}
   <p className="text-xs text-muted-foreground">El ID y las fechas se asignan automáticamente.</p>
   {error&&<p className="text-sm text-danger" role="alert">{error}</p>}
   <div className="flex justify-end gap-2"><button type="button" className="button-outline" onClick={()=>setEditing(null)}>Cancelar</button><button type="submit" className="button-primary">{isNew?'Registrar ciudad':'Guardar cambios'}</button></div>
  </form>}</Modal>
  <ConfirmDialog open={!!deleting} onClose={()=>setDeleting(null)} title="Eliminar ciudad" text={deleting?`Se eliminará «${deleting.name}» (${deleting.country}${deleting.province?`, ${deleting.province}`:''}) del catálogo. Esta acción no cambia los datos de las empresas ya registradas.`:''} confirmLabel="Eliminar ciudad" onConfirm={()=>{if(deleting){removeCity(deleting.id);toast.success(`Se eliminó «${deleting.name}».`);}}}/>
 </>;
}