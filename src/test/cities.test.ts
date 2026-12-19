import {describe,it,expect} from 'vitest';
import {cities,citySlug,cityError,upsertCity,type CityInput} from '@/components/rafiplus/data';
const input:CityInput={country:'Ecuador',province:null,name:'Loja',slug:'loja'};
describe('catálogo de ciudades',()=>{
 it('exige país y nombre',()=>{expect(cityError({...input,country:''},cities)).toBe('Escribe el país.');expect(cityError({...input,name:'  '},cities)).toBe('Escribe el nombre de la ciudad.');});
 it('permite una provincia vacía y la guarda como null',()=>{expect(cityError(input,cities)).toBe('');expect(upsertCity([], {...input,province:'  '},'2026-12-19T05:00:00Z')[0]?.province).toBeNull();});
 it('genera slug sin tildes ni espacios',()=>{expect(citySlug('  Santo Domingo de los Tsáchilas  ')).toBe('santo-domingo-de-los-tsachilas');});
 it('exige slug válido y único',()=>{expect(cityError({...input,slug:'Quito ciudad'},cities)).not.toBe('');expect(cityError({...input,slug:'quito'},cities)).toBe('Ya existe una ciudad con ese slug.');});
 it('rechaza duplicados en el mismo país y provincia, no en otra provincia',()=>{expect(cityError({...input,name:'QUÍTO',province:'pichincha',slug:'otra-ciudad'},cities)).toBe('Ya existe esa ciudad en el mismo país y provincia.');expect(cityError({...input,name:'Quito',province:'Otra provincia',slug:'otra-ciudad'},cities)).toBe('');});
 it('asigna id entero y fechas al crear',()=>{const now='2026-12-19T05:00:00Z';expect(upsertCity(cities,input,now).at(-1)).toMatchObject({id:4,created_at:now,updated_at:now});});
 it('conserva id y creación al editar y actualiza la fecha de modificación',()=>{const city=cities[0]!;const now='2026-12-19T05:00:00Z';expect(cityError(city,cities)).toBe('');const result=upsertCity(cities,{...city,name:'Quito Distrito'},now);expect(result[0]).toMatchObject({id:1,name:'Quito Distrito',created_at:city.created_at,updated_at:now});expect(result).toHaveLength(cities.length);});
});