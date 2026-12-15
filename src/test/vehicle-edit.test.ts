import {describe,expect,it} from 'vitest';
import {vehicles,vehicleEditError} from '@/components/rafiplus/data';

describe('edición de vehículos',()=>{
 const current=vehicles[0]!;
 it('permite corregir los datos conservando la placa del propio vehículo',()=>{
  expect(vehicleEditError({...current,model:'Tracker LT',km:43000},vehicles)).toBe('');
 });
 it('impide usar la placa de otro vehículo, incluso con separadores',()=>{
  expect(vehicleEditError({...current,plate:'pce-2341'},vehicles)).toBe('Ya existe otro vehículo con esa placa.');
 });
 it('rechaza una placa incompleta',()=>{
  expect(vehicleEditError({...current,plate:'AB12'},vehicles)).not.toBe('');
 });
 it('requiere marca y modelo',()=>{
  expect(vehicleEditError({...current,brand:' '},vehicles)).not.toBe('');
  expect(vehicleEditError({...current,model:''},vehicles)).not.toBe('');
 });
 it('rechaza años inválidos',()=>{
  for(const year of [NaN,1949,2028,2022.5])expect(vehicleEditError({...current,year},vehicles)).not.toBe('');
 });
 it('permite corregir kilometraje sin aceptar valores negativos o vacíos',()=>{
  expect(vehicleEditError({...current,km:0},vehicles)).toBe('');
  for(const km of [-1,NaN,1.5])expect(vehicleEditError({...current,km},vehicles)).not.toBe('');
 });
});