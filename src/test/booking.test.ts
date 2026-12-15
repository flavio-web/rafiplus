import {describe,expect,it} from 'vitest';
import {companyBranches,slotsTaken,SLOT_CAPACITY} from '@/components/rafiplus/data';

describe('agendamiento desde el taller',()=>{
 it('ofrece el taller actual y las sucursales de su misma empresa',()=>{
  expect(companyBranches('motor').map(c=>c.id)).toEqual(['motor','sur']);
  expect(companyBranches('sur').map(c=>c.id)).toEqual(['motor','sur']);
 });
 it('no ofrece otros talleres cuando la empresa no tiene sucursales',()=>{
  expect(companyBranches('auto').map(c=>c.id)).toEqual(['auto']);
 });
 it('cuenta los cupos ocupados sin las citas canceladas ni las inasistencias',()=>{
  const a={companyId:'motor',date:'2026-12-15',time:'09:00'};
  const list=[{...a,status:'Confirmada'},{...a,status:'Cancelada'},{...a,status:'No asistió'},{...a,status:'Pendiente'},{...a,companyId:'sur',status:'Confirmada'}];
  expect(slotsTaken(list,'motor','2026-12-15','09:00')).toBe(2);
  expect(SLOT_CAPACITY).toBe(2);
 });
});
