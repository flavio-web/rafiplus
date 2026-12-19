import {useState} from 'react';
import {Plus,Pencil,Power,ShieldCheck,Trash2,Users} from 'lucide-react';
import {toast} from 'sonner';
import {PageHeading,StatusBadge} from './shared';
import {companyError,categoryError,dateTime,initials,CATEGORY_NAME_MAX,type Company,type CompanyCategory,companyUserState,companyUserDateInput,companyUserDateValue,type CompanyUser,type CompanyUserInput} from './data';
import {useRafi} from './context';
import {DataTable,Modal,ConfirmDialog,Chip,type Column} from './kit';

const stateOf=(c:Company)=>c.active?'Activa':'Inactiva';
const IN_USE='No puedes desactivar la empresa en la que estás trabajando. Cambia de empresa primero.';

/** Administración de la plataforma (SUPER_ADMIN): registro de empresas con sus datos generales y control de acceso. */
export function CompaniesAdmin(){
 const {companyList,saveCompany,company,categories}=useRafi();const companyCategories=categories.map(c=>c.name);const [editing,setEditing]=useState<Company|null>(null);const [error,setError]=useState('');const [toggling,setToggling]=useState<Company|null>(null);const [membersOf,setMembersOf]=useState<Company|null>(null);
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
  {header:'ACCIONES',align:'right',cell:r=><div className="row-actions"><button type="button" className="button-outline" aria-label={`Gestionar usuarios de ${r.name} ${r.branch}`} onClick={()=>setMembersOf(r)}><Users size={14}/>Usuarios</button><button type="button" className="icon-button" title="Editar" aria-label={`Editar ${r.name} ${r.branch}`} onClick={()=>open(r)}><Pencil size={15}/></button><button type="button" className="button-outline" aria-label={`${r.active?'Desactivar':'Activar'} ${r.name} ${r.branch}`} onClick={()=>toggle(r)}><Power size={14}/>{r.active?'Desactivar':'Activar'}</button></div>},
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
  <Modal open={!!membersOf} onClose={()=>setMembersOf(null)} title="Usuarios de la empresa" wide>{membersOf&&<CompanyUsers company={companyList.find(c=>c.id===membersOf.id)??membersOf}/>}</Modal>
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

/** Gestión de CompanyUser dentro de la empresa; no modifica roles ni cuentas. */
function CompanyUsers({company}:{company:Company}){
 const {companyUsers,userList,saveCompanyUser}=useRafi();
 const [editing,setEditing]=useState<CompanyUserInput|null>(null);const [error,setError]=useState('');const [query,setQuery]=useState('');const [toggling,setToggling]=useState<CompanyUser|null>(null);
 const rows=companyUsers.filter(m=>m.companyId===company.id);const user=(id:string)=>userList.find(u=>u.id===id);
 const isNew=editing?.id===undefined;const current=rows.find(m=>m.id===editing?.id);
 const open=(input:CompanyUserInput)=>{setEditing(input);setError('');setQuery('');};
 const save=()=>{if(!editing)return;const problem=saveCompanyUser(editing);if(problem){setError(problem);return;}setEditing(null);toast.success(isNew?'Usuario vinculado a la empresa.':'Vínculo actualizado.');};
 const toggle=(m:CompanyUser)=>{if(m.isActive){setToggling(m);return;}const problem=saveCompanyUser(companyUserState(m,true,new Date().toISOString()));if(problem)toast.error(problem);else toast.success('Vínculo reactivado.');};
 const columns:Column<CompanyUser>[]=[
  {header:'ID',cell:m=>m.id,sort:m=>m.id},
  {header:'USUARIO',cell:m=><div className="cell-stack"><strong>{user(m.userId)?.name??'Usuario no disponible'}</strong><small>{user(m.userId)?.email}</small></div>,sort:m=>user(m.userId)?.name??''},
  {header:'ESTADO',cell:m=><StatusBadge status={m.isActive?'Activo':'Inactivo'}/>},
  {header:'INGRESO',cell:m=>m.joinedAt?dateTime(m.joinedAt):'Sin fecha',sort:m=>m.joinedAt??''},
  {header:'SALIDA',cell:m=>m.leftAt?dateTime(m.leftAt):'Sin fecha',sort:m=>m.leftAt??''},
  {header:'ACCIONES',cell:m=><div className="row-actions"><button className="icon-button" aria-label={`Editar vínculo de ${user(m.userId)?.name}`} onClick={()=>open(m)}><Pencil size={15}/></button><button className="button-outline" aria-label={`${m.isActive?'Desactivar':'Activar'} vínculo de ${user(m.userId)?.name}`} onClick={()=>toggle(m)}><Power size={14}/>{m.isActive?'Desactivar':'Activar'}</button></div>},
 ];
 const normalized=(s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const available=userList.filter(u=>!rows.some(m=>m.userId===u.id)).filter(u=>normalized(`${u.name} ${u.email}`).includes(normalized(query)));
 return <div className="space-y-4">
  <div><h3 className="font-semibold">{company.name} · {company.branch}</h3><p className="text-xs text-muted-foreground">La vinculación pertenece solo a este establecimiento. Desactivarla no elimina la cuenta ni cambia sus otras empresas.</p>{!company.active&&<p className="text-sm text-warning mt-2">Esta empresa está inactiva; sus vínculos se conservan.</p>}</div>
  {editing?<form className="space-y-4" noValidate onSubmit={e=>{e.preventDefault();save();}}>
   <h4 className="font-semibold">{isNew?'Vincular usuario':'Editar vínculo'}</h4>
   {isNew?<><label className="field-label">Buscar usuario registrado<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Nombre o correo"/></label><div className="max-h-52 overflow-y-auto space-y-2" role="group" aria-label="Usuarios disponibles">{available.length?available.map(u=><label key={u.id} className="checkbox-label rounded-lg border border-border p-3"><input type="radio" name="company-user" value={u.id} checked={editing.userId===u.id} onChange={()=>{setEditing({...editing,userId:u.id});setError('');}}/><span><strong className="block">{u.name}</strong><small className="text-muted-foreground">{u.email}</small></span></label>):<p className="text-sm text-muted-foreground">No hay usuarios disponibles con esa búsqueda. Los ya vinculados se editan o reactivan desde el listado.</p>}</div>{editing.userId&&<p className="text-sm">Seleccionado: <strong>{user(editing.userId)?.name}</strong></p>}</>:<p className="text-sm"><strong>{user(editing.userId)?.name}</strong><br/>{user(editing.userId)?.email}</p>}
   <label className="checkbox-label"><input type="checkbox" checked={editing.isActive} onChange={e=>{setEditing({...editing,isActive:e.target.checked,leftAt:e.target.checked?null:editing.leftAt});setError('');}}/>Vínculo activo</label>
   <div className="form-grid"><label className="field-label">Fecha de ingreso (opcional)<input type="datetime-local" value={companyUserDateInput(editing.joinedAt)} onChange={e=>{setEditing({...editing,joinedAt:companyUserDateValue(e.target.value)});setError('');}}/></label><label className="field-label">Fecha de salida (opcional)<input type="datetime-local" disabled={editing.isActive} value={companyUserDateInput(editing.leftAt)} onChange={e=>{setEditing({...editing,leftAt:companyUserDateValue(e.target.value)});setError('');}}/></label></div>
   <p className="text-xs text-muted-foreground">Fechas en horario de Ecuador. Puedes dejarlas vacías. La salida se permite solo cuando el vínculo está inactivo.</p>
   {current&&<p className="text-xs text-muted-foreground">ID {current.id} · Creado: {dateTime(current.createdAt)} · Actualizado: {dateTime(current.updatedAt)}</p>}
   {error&&<p role="alert" className="text-sm text-danger">{error}</p>}
   <div className="flex justify-end gap-2"><button type="button" className="button-outline" onClick={()=>setEditing(null)}>Cancelar</button><button type="submit" className="button-primary">{isNew?'Guardar vínculo':'Guardar cambios'}</button></div>
  </form>:<><div className="flex items-center justify-between gap-2 flex-wrap"><p className="text-sm text-muted-foreground">{rows.length} vinculados · {rows.filter(m=>m.isActive).length} activos</p><button className="button-primary" onClick={()=>open({companyId:company.id,userId:'',isActive:true,joinedAt:null,leftAt:null})}><Plus size={16}/>Vincular usuario</button></div><DataTable rows={rows} columns={columns} rowKey={m=>String(m.id)} searchText={m=>`${user(m.userId)?.name} ${user(m.userId)?.email}`} searchPlaceholder="Buscar usuario vinculado…" filters={[{label:'Estado del vínculo',get:m=>m.isActive?'Activo':'Inactivo'}]} emptyTitle="No hay usuarios vinculados" emptyText="Vincula un usuario registrado a esta empresa."/></>}
  <p className="text-xs text-muted-foreground">Demostración: no se envían invitaciones ni se modifican accesos reales. Los cambios se pierden al recargar.</p>
  <ConfirmDialog open={!!toggling} onClose={()=>setToggling(null)} title="Desactivar vínculo" text={`Se desactivará el vínculo de ${user(toggling?.userId??'')?.name??''} únicamente con ${company.name} · ${company.branch}. Se registrará la salida de hoy; la cuenta y las otras vinculaciones se conservan.`} confirmLabel="Desactivar vínculo" onConfirm={()=>{if(!toggling)return;const problem=saveCompanyUser(companyUserState(toggling,false,new Date().toISOString()));if(problem)toast.error(problem);else toast.success('Vínculo desactivado.');}}/>
 </div>;
}
