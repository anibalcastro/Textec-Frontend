import React from 'react';
import {render,screen,cleanup,fireEvent} from '@testing-library/react';
import {MemoryRouter,Routes,Route} from 'react-router-dom';
import {vi,expect,it,afterEach} from 'vitest';
import Detalle from './DetalleClienteMedicion';
import Cookies from 'js-cookie';
import {textechFetch} from '../../textechHttp.js';
vi.mock('../../textechHttp.js',()=>({textechFetch:vi.fn(),puedeEditar:r=>['Admin','Colaborador'].includes(r)}));
vi.mock('sweetalert2',()=>({default:{fire:vi.fn()}}));
const medidas=[{id:8,id_cliente:42,articulo:'Camisa',fecha:'2026-12-01'}];
function abrir(lista=medidas,role='Admin'){
  Cookies.set('role',role);
  textechFetch.mockImplementation(async url=>{
    const cliente=url.endsWith('/cliente/42');
    if(!cliente && !url.endsWith('/medicion/42')) throw Error('Ruta incorrecta');
    return {ok:true,status:200,json:async()=>({data:cliente?{id:42,nombre:'Ana',apellido1:'Mora'}:lista})};
  });
  render(<MemoryRouter initialEntries={['/mediciones/cliente/42']}><Routes>
    <Route path="/mediciones/cliente/:userId" element={<Detalle/>}/>
  </Routes></MemoryRouter>);
}
afterEach(()=>{cleanup();Cookies.remove('role');localStorage.clear();vi.resetAllMocks()});
it('abre directamente sin una lista guardada',async()=>{
  abrir();
  expect(await screen.findByText('Ana Mora')).toBeTruthy();
  expect(screen.getByText('Camisa').closest('a').getAttribute('href')).toBe('/mediciones/8');
  expect(screen.getByText('Agregar')).toBeTruthy();
});
it('ignora datos antiguos corruptos y respeta Visor',async()=>{
  localStorage.setItem('data','{');
  abrir(medidas,'Visor');
  expect(await screen.findByText('Camisa')).toBeTruthy();
  expect(screen.queryByText('Agregar')).toBeNull();
});
it('indica que no hay registros',async()=>{
  abrir([],'Colaborador');
  expect(await screen.findByText(/No hay mediciones/)).toBeTruthy();
});
it('permite reintentar si la respuesta es inválida',async()=>{
  abrir(null);
  const retry=await screen.findByText('Reintentar');
  textechFetch.mockImplementation(async url=>({ok:true,json:async()=>({data:url.endsWith('/cliente/42')?{id:42,nombre:'Ana'}:medidas})}));
  fireEvent.click(retry);
  expect(await screen.findByText('Camisa')).toBeTruthy();
});
