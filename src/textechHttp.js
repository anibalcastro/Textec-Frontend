import Cookies from 'js-cookie';
import Swal from 'sweetalert2';
import { TEXTECH_API_ORIGIN } from './textechApiOrigin.js';

let aviso = 0;
function informar(texto) {
  if (Date.now() < aviso) return;
  aviso = Date.now() + 3000;
  void Swal.fire({ icon: 'warning', title: 'Textech', text: texto });
}

export function puedeEditar(rol) {
  return rol === 'Admin' || rol === 'Colaborador';
}

async function requestTextec(input, options = {}) {
  const url = new URL(input);
  if (url.origin !== TEXTECH_API_ORIGIN || !url.pathname.startsWith('/api/v1/') ||
      url.username || url.password) throw new Error('Destino de API no permitido.');

  const login = /^\/api\/v1\/login\/?$/.test(url.pathname);
  const headers = new Headers(options.headers);
  const token = Cookies.get('jwtToken');
  headers.set('Accept', 'application/json');
  headers.delete('Authorization');
  if (!login && token) headers.set('Authorization', 'Bearer ' + token);

  let res;
  try {
    res = await fetch(url, { ...options, headers, redirect: 'error' });
  } catch (error) {
    if (error.name !== 'AbortError') informar('No se pudo conectar con la API de Textech.');
    throw error;
  }
  if (!login && res.status === 401) {
    if (token && token === Cookies.get('jwtToken')) {
      Cookies.remove('jwtToken');
      Cookies.remove('role');
      window.location.replace('/');
    }
    throw new Error('Sesión no válida.');
  }
  if (res.status === 403 || res.status >= 500) {
    const message = res.status === 403 ? 'Tu rol no permite esta acción.' : 'Error del servidor. Revisá el registro de Laravel.';
    informar(message);
    throw new Error(message);
  }
  // Conservar el estado HTTP y los mensajes de validación que leen los formularios.
  if (res.status === 422) informar('Revisá los datos enviados. Hay campos que requieren corrección.');
  if (res.status === 204 || res.status === 205) return res;
  const original = res.json.bind(res);
  res.json = async () => {
    try { return await original(); }
    catch (error) {
      informar('La API devolvió una respuesta inesperada. Revisá la dirección y el puerto de Laravel.');
      throw new Error('Respuesta JSON inválida (HTTP ' + res.status + ').', { cause: error });
    }
  };
  return res;
}

let activeTextec = 0;
let delayTextec;
let barTextec;
export async function textechFetch(...args) {
  if (++activeTextec === 1) {
    delayTextec = setTimeout(() => {
      barTextec = document.createElement("div");
      barTextec.setAttribute("role","status");
      barTextec.className="tt-progress";
      barTextec.textContent="Cargando…";
      document.body.appendChild(barTextec);
    }, 220);
  }
  try {
    return await requestTextec(...args);
  } finally {
    if (--activeTextec === 0) {
      clearTimeout(delayTextec);
      barTextec?.remove();
      barTextec = null;
    }
  }
}
