// Solo la compilación de producción puede usar una API externa.
const production = process.env.NODE_ENV === 'production';
const url = new URL(process.env.REACT_APP_API_BASE_URL ||
  (production ? 'https://api.textechsolutionscr.com' : 'http://127.0.0.1:8000'));

if (url.pathname !== '/' || url.search || url.hash || url.username || url.password ||
    (production ? url.protocol !== 'https:' :
      !['http://127.0.0.1:8000', 'http://localhost:8000'].includes(url.origin))) {
  throw new Error('Revisá REACT_APP_API_BASE_URL. Usá solo el origen, sin /api ni /api/v1.');
}
export const TEXTECH_API_ORIGIN = url.origin;
