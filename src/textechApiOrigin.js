// Las rutas de cada módulo ya incluyen /api/v1 o /storage.
const production = import.meta.env.PROD;
const local = 'http://127.0.0.1:8000';
const remote = 'https://api.textechsolutionscr.com';
const value = import.meta.env.VITE_API_BASE_URL || (production ? remote : local);
const url = new URL(value);
if (url.username || url.password || url.search || url.hash ||
    !/^\/(?:api(?:\/v1)?\/?)?$/.test(url.pathname) ||
    (production ? url.origin !== remote :
      ![local, 'http://localhost:8000', 'http://127.0.0.1:8001', 'http://localhost:8001'].includes(url.origin))) {
  throw new Error('Revisá VITE_API_BASE_URL. Usá el origen de Textech correspondiente al entorno.');
}
export const TEXTECH_API_ORIGIN = url.origin;
