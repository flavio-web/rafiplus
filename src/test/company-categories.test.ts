import {describe,expect,it} from 'vitest';
import {categoryError,companies,companyCategories,dateTime,nextCategoryId} from '@/components/rafiplus/data';

describe('categorías de empresas',()=>{
 it('exige un nombre',()=>{expect(categoryError('   ',companyCategories)).toBe('Escribe el nombre de la categoría.');});
 it('no permite repetir una categoría, aunque cambien mayúsculas o tildes',()=>{
  expect(categoryError('mecanica GENERAL',companyCategories)).toBe('Ya existe una categoría con ese nombre.');
 });
 it('permite guardar una categoría con su propio nombre y crear una nueva',()=>{
  expect(categoryError('Lubricadora',companyCategories,1)).toBe('');
  expect(categoryError('Aire acondicionado',companyCategories)).toBe('');
 });
 it('una categoría nueva recibe el siguiente id entero',()=>{
  expect(nextCategoryId(companyCategories)).toBe(7);
  expect(nextCategoryId([])).toBe(1);
 });
 it('las empresas de ejemplo solo usan categorías del catálogo',()=>{
  const names=companyCategories.map(c=>c.name);
  for(const c of companies)for(const x of c.categories)expect(names).toContain(x);
 });
 it('muestra las fechas en horario de Ecuador',()=>{expect(dateTime('2026-03-02T14:10:00Z')).toBe('02/03/2026 09:10');});
});
