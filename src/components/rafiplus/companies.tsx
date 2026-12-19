import {useState} from 'react';
import {Plus,Pencil,Power,ShieldCheck,Trash2} from 'lucide-react';
import {toast} from 'sonner';
import {PageHeading,StatusBadge} from './shared';
import {companyError,categoryError,dateTime,initials,CATEGORY_NAME_MAX,type Company,type CompanyCategory} from './data';
import {useRafi} from './context';
import {DataTable,Modal,ConfirmDialog,Chip,type Column} from './kit';

const stateOf=(c:Company)=>c.active?'Activa':'Inactiva';
const IN_USE='No puedes desactivar la empresa en la que estás trabajando. Cambia de empresa primero.';

/** Administración de la plataforma (SUPER_ADMIN): registro de empresas con sus datos generales y control de acceso. */
export function CompaniesAdmin(){
 const {companyList,saveCompany,company,categories}=useRafi();const companyCategories=categories.map(c=>c.name);const [editing,setEditing]=useState<Company|null>(null);const [error,setError]=useState('');const [toggling,setToggling]=useState<Company|null>(null);
 const isNew=!!editing&&!companyList.some(c=>c.id===editing.id);const roots=companyList.filter(c=>!c.parentId&&c.id!==editing?.id);const hasBranches=!!editing&&companyList.some(c=>c.parentId===editing.id);
 const active=companyList.filter(c=>c.active).length;
 const open=(c:Company)=>{setError('');setEditing(c);};
 const blank=():Company=>({id:`e-${Date.now()}`,name:'',branch:'Matriz',city:'',initials:'',parentId:null,ruc:'',legalName:'',address:'',phone:'',email:'',hours:'Por configurar',distance:'—',active:true,categories:[]});
 const set=(patch:Partial<Company>)=>{if(editing){setEditing({...editing,...patch});setError('');}};
 const pickParent=(id:string)=>{const p=companyList.find(c=>c.id===id);if(!editing)return;if(p)set({parentId:p.id,name:p.name,legalName:p.legalName,ruc:p.ruc,categories:p.categories,branch:editing.branch==='Matriz'?'':editing.branch});else set({parentId:null});};
 const save=()=>{if(!editing)return;const clean:Company={...editing,name:editing.name.trim(),legalName:editing.legalName.trim(),ruc:editing.ruc.trim(),branch:editing.branch.trim(),city:editing.city.trim(),address:editing.address.trim(),phone:editing.phone.trim(),email:editing.email.trim(),initials:initials(editing.name.trim()).toUpperCase()};
  const problem=companyError(clean,companyList)||(!clean.active&&clean.id===company.id?IN_USE:'');if(problem){setError(problem);return;}
  saveCompany(clean);setEditing(null);toast.success(isNew?'Empresa registrada. En la demostración no se guarda al recargar.':'Datos de la empresa actualizados.');};
 const toggle=(c:Company)=>{if(c.active){if(c.id===company.id){toast.error(IN_USE);return;}setToggling(c);}else{saveCompany({...c,active:true});toast.success(`${c.name} – ${c.branch} está activa de nuevo.`);}};
 const columns:Column<Company>[]=[
  {header:'EMPRESA',cell:r=><div className="client-cell"><span className="company-avatar">{r.initials}</span><div><strong>{r.name}</strong><span>{r.branch}{r.parentId?' · Sucursal':' · Principal'}</span></div></div>,sort:r=>`${r.name} ${r.branch}`},
  {header:'RUC',cell:r=><div className="cell-stack"><strong>{r.ruc}</strong><small>{r.legalName}</small></div>,sort:r=>r.ruc},
  {header:'CIUDAD',cell:r=>r.city,sort:r=>r.city},
  {header:'CONTACTO',cell:r=><div className="cell-stack"><strong>{r.phone||'Sin teléfono'}</strong><small>{r.email||'Sin correo'}</small></div>},
  {header:'ESTADO',cell:r=><StatusBadge status={stateOf(r)}/>,sort:r=>stateOf(r)},
  {header:'ACCIONES',align:'right',cell:r=><div className="row-actions"><button type="button" className="icon-button" title="Editar" aria-label={`Editar ${r.name} ${r.branch}`} onClick={()=>open(r)}><Pencil size={15}/></button><button type="button" className="button-outline" aria-label={`${r.active?'Desactivar':'Activar'} ${r.name} ${r.branch}`} onClick={()=>toggle(r)}><Power size={14}/>{r.active?'Desactivar':'Activar'}</button></div>},
 ];
 return <><PageHeading title="Empresas" description="Registra los talleres de la plataforma y controla cuáles pueden usar RafiPlus."><Chip tone="info"><ShieldCheck size={12} className="inline mr-1"/>SUPER_ADMIN</Chip><button className="button-primary" onClick={()=>open(blank())}><Plus size={16}/>Registrar empresa</button></PageHeading>
  <DataTable rows={companyList} columns={columns} rowKey={r=>r.id} searchText={r=>`${r.name} ${r.branch} ${r.legalName} ${r.ruc} ${r.city}`} filters={[{label:'Estado',get:stateOf},{label:'Ciudad',get:r=>r.city}]} searchPlaceholder="Buscar por nombre, RUC o ciudad…" emptyTitle="No encontramos empresas" toolbar={<span className="text-xs text-muted-foreground" role="status">{companyList.length} registradas · {active} activas · {companyList.length-active} inactivas</span>}/>
  <Modal open={!!editing} onClose={()=>setEditing(null)} title={isNew?'Registrar empresa':'Editar empresa'} wide>{editing&&<form className="space-y-4" noValidate onSubmit={e=>{e.preventDefault();save();}}>
   <div className="form-grid">
    <label className="field-label span-full">Tipo de registro<select value={editing.parentId??''} disabled={hasBranches} onChange={e=>pickParent(e.target.value)}><option value="">Empresa principal</option>{roots.map(c=><option key={c.id} value={c.id}>Sucursal de {c.name}</option>)}</select>{hasBranches&&<small className="block mt-1 text-muted-foreground font-normal">Tiene sucursales registradas, por eso se mantiene como principal.</small>}</label>
    <label className="field-label">Nombre comercial<input value={editing.name} readOnly={!!editing.parentId} onChange={e=>set({name:e.target.value})} placeholder="Ej. LUBRICENTRO ANDES"/></label>
    <label className="field-label">Razón social<input value={editing.legalName} readOnly={!!editing.parentId} onChange={e=>set({legalName:e.target.value})}/></label>
    <label className="field-label">RUC<input value={editing.ruc} readOnly={!!editing.parentId} inputMode="numeric" maxLength={13} onChange={e=>set({ruc:e.target.value.replace(/\D/g,'')})} placeholder="13 dígitos"/></label>
    <label className="field-label">Establecimiento o sucursal<input value={editing.branch} onChange={e=>set({branch:e.target.value})} placeholder="Ej. Matriz, Sucursal Norte"/></label>
    <label className="field-label">Ciudad<input value={editing.city} onChange={e=>set({city:e.target.value})}/></label>
    <label className="field-label">Teléfono<input value={editing.phone} inputMode="tel" onChange={e=>set({phone:e.target.value})}/></label>
    <label className="field-label">Correo<input type="email" value={editing.email} onChange={e=>set({email:e.target.value})}/></label>
    <label className="field-label">Dirección<input value={editing.address} onChange={e=>set({address:e.target.value})}/></label>
   </div>
   {editing.parentId&&<p className="text-xs text-muted-foreground">El nombre comercial, la razón social y el RUC se toman de la empresa principal.</p>}
   <div><p className="field-label">Categorías de la empresa</p><div className="chip-row">{companyCategories.map(c=><button type="button" key={c} aria-pressed={editing.categories.includes(c)} className={`chip-toggle ${editing.categories.includes(c)?'active':''}`} onClick={()=>set({categories:editing.categories.includes(c)?editing.categories.filter(x=>x!==c):[...editing.categories,c]})}>{c}</button>)}</div></div>
   <label className="checkbox-label"><input type="checkbox" checked={editing.active} onChange={e=>set({active:e.target.checked})}/>Empresa activa (puede usar RafiPlus y recibir citas)</label>
   <p className="text-xs text-muted-foreground">Horarios, parámetros, facturación y logo los completa cada taller en su Configuración.</p>
   {error&&<p role="alert" className="text-sm text-danger">{error}</p>}
   <div className="flex justify-end gap-2"><button type="button" className="button-outline" onClick={()=>setEditing(null)}>Cancelar</button><button className="button-primary" type="submit">{isNew?'Registrar empresa':'Guardar cambios'}</button></div>
  </form>}</Modal>
  <ConfirmDialog open={!!toggling} onClose={()=>setToggling(null)} onConfirm={()=>{if(!toggling)return;saveCompany({...toggling,active:false});toast.success(`${toggling.name} – ${toggling.branch} quedó inactiva.`);}} title="Desactivar empresa" text={toggling?`${toggling.name} – ${toggling.branch} dejará de aparecer para sus usuarios y no recibirá citas nuevas. Sus datos se conservan y puedes activarla cuando quieras.`:''} confirmLabel="Desactivar"/></>;
}

/** Catálogo de categorías de empresas (SUPER_ADMIN): listado, alta, edición y eliminación. */
export function CompanyCategories(){
 const {categories,saveCategory,removeCategory,companyList}=useRafi();const [editing,setEditing]=useState<{id?:number;name:string}|null>(null);const [error,setError]=useState('');const [deleting,setDeleting]=useState<CompanyCategory|null>(null);
 const isNew=!!editing&&editing.id===undefined;const current=categories.find(c=>c.id===editing?.id);const uses=(c:CompanyCategory)=>companyList.filter(x=>x.categories.includes(c.name)).length;
 const open=(c:{id?:number;name:string})=>{setError('');setEditing(c);};
 const save=()=>{if(!editing)return;const problem=categoryError(editing.name,categories,editing.id);if(problem){setError(problem);return;}saveCategory(editing);setEditing(null);toast.success(isNew?'Categoría creada. En la demostración no se guarda al recargar.':'Categoría actualizada.');};
 const columns:Column<CompanyCategory>[]=[
  {header:'ID',cell:r=><strong>{r.id}</strong>,sort:r=>r.id},
  {header:'NOMBRE',cell:r=><strong>{r.name}</strong>,sort:r=>r.name},
  {header:'EMPRESAS',cell:r=>{const n=uses(r);return n?`${n} empresa${n>1?'s':''}`:'Sin empresas';},sort:uses},
  {header:'CREADA',cell:r=>dateTime(r.createdAt),sort:r=>r.createdAt},
  {header:'ACTUALIZADA',cell:r=>dateTime(r.updatedAt),sort:r=>r.updatedAt},
  {header:'ACCIONES',align:'right',cell:r=><div className="row-actions"><button type="button" className="icon-button" title="Editar" aria-label={`Editar ${r.name}`} onClick={()=>open({id:r.id,name:r.name})}><Pencil size={15}/></button><button type="button" className="icon-button" title="Eliminar" aria-label={`Eliminar ${r.name}`} onClick={()=>setDeleting(r)}><Trash2 size={15}/></button></div>},
 ];
 return <><PageHeading title="Categorías de empresas" description="El catálogo con el que se clasifica cada taller de la plataforma."><Chip tone="info"><ShieldCheck size={12} className="inline mr-1"/>SUPER_ADMIN</Chip><button className="button-primary" onClick={()=>open({name:''})}><Plus size={16}/>Nueva categoría</button></PageHeading>
  <DataTable rows={categories} columns={columns} rowKey={r=>String(r.id)} searchText={r=>`${r.id} ${r.name}`} searchPlaceholder="Buscar categoría…" emptyTitle={categories.length?'No encontramos categorías':'Aún no hay categorías'} emptyText={categories.length?'Prueba con otra búsqueda.':'Crea la primera para clasificar a las empresas.'} toolbar={<span className="text-xs text-muted-foreground" role="status">{categories.length} {categories.length===1?'categoría':'categorías'}</span>}/>
  <Modal open={!!editing} onClose={()=>setEditing(null)} title={isNew?'Nueva categoría':'Editar categoría'}>{editing&&<form className="space-y-4" noValidate onSubmit={e=>{e.preventDefault();save();}}>
   <label className="field-label">Nombre<input autoFocus value={editing.name} maxLength={CATEGORY_NAME_MAX} onChange={e=>{setEditing({...editing,name:e.target.value});setError('');}} placeholder="Ej. Aire acondicionado"/></label>
   {error&&<p role="alert" className="text-sm text-danger">{error}</p>}
   {current&&<p className="text-xs text-muted-foreground">ID {current.id} · Creada el {dateTime(current.createdAt)} · Actualizada el {dateTime(current.updatedAt)}. Si cambias el nombre, se actualiza en las empresas que ya la tienen.</p>}
   <div className="flex justify-end gap-2"><button type="button" className="button-outline" onClick={()=>setEditing(null)}>Cancelar</button><button className="button-primary" type="submit">{isNew?'Crear categoría':'Guardar cambios'}</button></div>
  </form>}</Modal>
  <ConfirmDialog open={!!deleting} onClose={()=>setDeleting(null)} onConfirm={()=>{if(!deleting)return;removeCategory(deleting.id);toast.success(`Se eliminó «${deleting.name}».`);}} title="Eliminar categoría" text={deleting?(uses(deleting)?`«${deleting.name}» está asignada a ${uses(deleting)} empresa${uses(deleting)>1?'s':''}. Al eliminarla también se quita de esas empresas.`:`«${deleting.name}» no está asignada a ninguna empresa.`):''} confirmLabel="Eliminar"/></>;
}
