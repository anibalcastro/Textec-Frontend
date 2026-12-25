import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { FiArrowUpRight, FiArrowRight, FiBriefcase, FiCalendar, FiClipboard, FiGrid,
  FiPlus, FiRefreshCw, FiScissors, FiUsers, FiPackage } from "react-icons/fi";
import { textechFetch, puedeEditar } from "../textechHttp.js";
import { TEXTECH_API_ORIGIN } from "../textechApiOrigin.js";
import marca from "../Images/Logos/Icono.webp";
import "./TextecInicio.css";

const metrics = [
  ["Clientes", "clientes/cantidad/cantidad", "cantidad_clientes", "/clientes", FiUsers],
  ["Mediciones", "mediciones/cantidad/cantidad", "cantidad_mediciones", "/mediciones", FiScissors],
  ["Empresas", "empresas/cantidad", "cant_empresas", "/empresas", FiBriefcase],
];
const stages = [
  ["En taller", "cantidad_taller", "#146864"],
  ["Entrega en tienda", "cantidad_entrega_tienda", "#df9950"],
  ["Entregados al cliente", "cantidad_entrega_cliente", "#83bab4"],
];
const shortcuts = [
  ["Pedidos", "/orden", FiClipboard], ["Calendario", "/calendario", FiCalendar],
  ["Inventario", "/inventario", FiPackage], ["Reparaciones", "/reparaciones", FiGrid],
];
const format = n => n == null ? "—" : Number(n).toLocaleString("es-CR");
function count(data, key) {
  const n = data[key];
  if (n == null || n === "" || !Number.isSafeInteger(Number(n)) || Number(n) < 0) {
    throw new Error("Cantidad no disponible");
  }
  return Number(n);
}

export default function Dashboard() {
  const role = Cookies.get("role");
  const [attempt, retry] = useState(0);
  const [stats, setStats] = useState({ values: [], loading: true });
  useEffect(() => {
    for (const key of ["filtro", "tipoFiltro", "currentPage", "filtroClientes", "tipoFiltroClientes"]) {
      localStorage.removeItem(key);
    }
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setStats(prev => ({ ...prev, loading: true, failed: false }));
    async function load(path) {
      const res = await textechFetch(TEXTECH_API_ORIGIN + "/api/v1/" + path, { signal });
      if (!res.ok) throw new Error("Consulta fallida");
      return res.json();
    }
    const jobs = metrics.map(([, path, key]) => load(path).then(data => count(data, key)));
    jobs.push(load("ordenes/cantidad").then(data => stages.map(([, key]) => count(data, key))));
    Promise.allSettled(jobs).then(results => {
      if (signal.aborted) return;
      setStats({ values: results.map(r => r.value), loading: false,
        failed: results.some(r => r.status === "rejected"), time: new Date() });
    });
    return () => controller.abort();
  }, [attempt]);
  const values = stats.values[3];
  const total = values?.reduce((a,b) => a + b, 0);
  const pct = i => total ? 100 * values[i] / total : 0;
  const ring = total ? `conic-gradient(${stages[0][2]} 0 ${pct(0)}%, ${stages[1][2]} 0 ${pct(0)+pct(1)}%, ${stages[2][2]} 0)` : "#e5eeec";
  const date = new Date().toLocaleDateString("es-CR", {day:"numeric", month:"long", year:"numeric", timeZone:"America/Costa_Rica"});
  const valid = puedeEditar(role) || role === "Visor";
  return (
    <section className="tx tx-home" lang="es" aria-label="Inicio">
      <div className="tx-top">
        <div className="tx-brand"><img src={marca} alt="" />TEX TEC</div>
        <div className="tx-user"><span><FiCalendar/>{date}</span><b>{role === "Admin" ? "Administrador" : valid ? role : "Sin rol"}</b></div>
      </div>
      <div className="tx-heading">
        <div><h1>Resumen general</h1>
          <p aria-live="polite">{stats.loading ? "Actualizando…" : stats.failed ? "Algunos datos no están disponibles." :
            "Actualizado a las " + stats.time?.toLocaleTimeString("es-CR",{hour:"2-digit",minute:"2-digit",timeZone:"America/Costa_Rica"})}</p>
        </div>
        <div className="tx-controls">
          <button className="tx-refresh" title="Actualizar" aria-label="Actualizar datos" disabled={stats.loading} onClick={() => retry(n => n+1)}><FiRefreshCw/></button>
          {puedeEditar(role) && <Link className="tx-button" to="/orden/registro"><FiPlus/>Nuevo pedido</Link>}
        </div>
      </div>
      {stats.failed && <div role="alert">Revisá tu conexión o tus permisos. <button onClick={() => retry(n => n+1)}>Reintentar</button></div>}
      <div className="tx-stats">
        {metrics.map(([name,,,url,Icon],i) => <Link className="tx-card tx-metric" key={name} to={url}>
          <i><Icon/></i><div>{name}<strong>{format(stats.values[i])}</strong></div><FiArrowUpRight/>
        </Link>)}
      </div>
      <div className="tx-grid">
        <section className="tx-card tx-orders">
          <div className="tx-row"><h2>Estado de pedidos</h2><Link to="/orden">Ver pedidos <FiArrowRight/></Link></div>
          <div className="tx-chart">
            <div className="tx-ring" style={{background:ring}}><div><strong>{format(total)}</strong>Pedidos</div></div>
            <div className="tx-legend">{stages.map(([name,key,color],i) =>
              <div key={key}><i style={{background:color}}/>{name}<b>{format(values?.[i])}</b></div>)}</div>
          </div>
        </section>
        <section className="tx-card tx-links">
          <h2>Accesos rápidos</h2>
          {valid && shortcuts.map(([name,path,Icon]) => <Link key={path} to={path}><Icon/>{name}<FiArrowRight/></Link>)}
          {!valid && <p>Consultá con administración para asignar tu rol.</p>}
        </section>
      </div>
    </section>
  );
}
