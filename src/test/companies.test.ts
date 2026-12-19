import {describe,expect,it} from 'vitest';
import {activeCompanies,companies,companyBranches,companyError,type Company} from '@/components/rafiplus/data';

const nueva:Company={id:'x1',name:'LUBRICENTRO ANDES',branch:'Matriz',city:'Cuenca',initials:'LA',parentId:null,ruc:'0190123456001',legalName:'Lubricentro Andes S.A.',address:'',phone:'',email:'',hours:'',distance:'',active:true,categories:[]};

describe('registro de empresas por el SUPER_ADMIN',()=>{
 it('acepta una empresa con sus datos generales',()=>{expect(companyError(nueva,companies)).toBe('');});
 it('exige nombre comercial, razón social y ciudad',()=>{
  expect(companyError({...nueva,name:' '},companies)).toContain('nombre comercial');
  expect(companyError({...nueva,legalName:''},companies)).toContain('razón social');
  expect(companyError({...nueva,city:''},companies)).toContain('ciudad');
 });
 it('exige un RUC de 13 dígitos',()=>{expect(companyError({...nueva,ruc:'019012345600'},companies)).toContain('13 dígitos');});
 it('no permite repetir el RUC de otra empresa',()=>{expect(companyError({...nueva,ruc:'1792345678001'},companies)).toContain('RUC');});
 it('una sucursal comparte el RUC de su empresa principal, con otro nombre de sucursal',()=>{
  const sucursal={...nueva,parentId:'motor',name:'MOTOR PRO',ruc:'1792345678001',branch:'Sucursal Valle'};
  expect(companyError(sucursal,companies)).toBe('');
  expect(companyError({...sucursal,branch:'sucursal sur'},companies)).toContain('sucursal con ese nombre');
 });
 it('una empresa inactiva deja de ofrecerse',()=>{
  const list=companies.map(c=>c.id==='sur'?{...c,active:false}:c);
  expect(activeCompanies(list).map(c=>c.id)).toEqual(['motor','auto']);
  expect(companyBranches('motor',list).filter(c=>c.active).map(c=>c.id)).toEqual(['motor']);
 });
});
