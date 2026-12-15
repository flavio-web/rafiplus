import {describe,expect,it} from 'vitest';
import {assignTechnicians,findRegisteredPerson,skillError,technicians,customers,skills,orders} from '@/components/rafiplus/data';

describe('técnicos de una orden',()=>{
 it('acepta varios técnicos a la vez y los muestra juntos',()=>{
  expect(assignTechnicians(['Andrés Pérez','Luis Cárdenas'])).toEqual({technicians:['Andrés Pérez','Luis Cárdenas'],technician:'Andrés Pérez, Luis Cárdenas'});
 });
 it('no repite a la misma persona',()=>{
  expect(assignTechnicians(['Andrés Pérez','Andrés Pérez ']).technicians).toEqual(['Andrés Pérez']);
 });
 it('sin técnicos la orden queda sin asignar',()=>{
  expect(assignTechnicians([])).toEqual({technicians:[],technician:'Sin asignar'});
 });
 it('las órdenes de ejemplo solo usan técnicos de su empresa',()=>{
  for(const o of orders)for(const n of o.technicians)expect(technicians.find(t=>t.name===n)?.companies).toContain(o.companyId);
 });
});

describe('alta de técnico por cédula',()=>{
 it('reconoce a un técnico ya registrado en otra empresa',()=>{
  expect(findRegisteredPerson('0915566778',technicians,customers)).toMatchObject({name:'Patricio Guamán',source:'Técnico'});
 });
 it('reconoce a un cliente o a una cuenta ya registrada',()=>{
  expect(findRegisteredPerson(customers[0]!.idNumber,technicians,customers)).toMatchObject({name:customers[0]!.name,source:'Cliente'});
  expect(findRegisteredPerson(' 1716677889 ',technicians,customers)?.name).toBe('Diego Tipán');
 });
 it('una cédula desconocida no devuelve a nadie',()=>{
  expect(findRegisteredPerson('1700000000',technicians,customers)).toBeUndefined();
  expect(findRegisteredPerson('',technicians,customers)).toBeUndefined();
 });
});

describe('habilidades',()=>{
 it('exige un nombre',()=>{expect(skillError('  ',skills)).not.toBe('');});
 it('no permite repetir una habilidad, aunque cambien mayúsculas o tildes',()=>{
  expect(skillError('mecanica GENERAL',skills)).toBe('Ya existe una habilidad con ese nombre.');
 });
 it('permite guardar una habilidad con su propio nombre y crear una nueva',()=>{
  expect(skillError('Frenos',skills,'s4')).toBe('');
  expect(skillError('Cajas automáticas',skills)).toBe('');
 });
});
