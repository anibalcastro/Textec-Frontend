import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Cookies from "js-cookie";
import { textechFetch, puedeEditar } from "../../textechHttp.js";
import { TEXTECH_API_ORIGIN } from "../../textechApiOrigin.js";
import CardMediciones from "../../components/card-mediciones/Card-Mediciones";

async function consultar(ruta, signal) {
  const res = await textechFetch(`${TEXTECH_API_ORIGIN}/api/v1/${ruta}`, { signal });
  if (!res.ok) throw new Error("Consulta fallida");
  const body = await res.json();
  return body?.data;
}

export default function DetalleClienteMediciones() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [intento, reintentar] = useState(0);
  const [estado, cambiar] = useState(null);

  useEffect(() => {
    const control = new AbortController();
    const { signal } = control;
    const timer = setTimeout(() => control.abort(), 25000);
    let activo = true;
    cambiar(null);
    async function cargar() {
      try {
        if (!/^[1-9][0-9]*$/.test(userId)) throw new Error("ID inválido");
        const [cliente, datos] = await Promise.all([
          consultar(`cliente/${userId}`, signal),
          consultar(`medicion/${userId}`, signal),
        ]);
        if (!cliente || typeof cliente.nombre !== "string" ||
            (cliente.id != null && String(cliente.id) !== userId) ||
            !datos || typeof datos !== "object") throw new Error("Datos inválidos");
        const mediciones = Object.values(datos);
        if (mediciones.some(m => !m?.id || (m.id_cliente != null && String(m.id_cliente) !== userId))) {
          throw new Error("Medición inválida");
        }
        if (activo) cambiar({ userId, cliente, mediciones });
      } catch {
        if (activo) cambiar({ userId, error: true });
      } finally {
        clearTimeout(timer);
      }
    }
    cargar();
    return () => { activo = false; clearTimeout(timer); control.abort(); };
  }, [userId, intento]);

  const actual = estado?.userId === userId ? estado : null;
  const cliente = actual?.cliente;
  const mediciones = actual?.mediciones;
  const unir = (campos, separador) => campos.filter(v => typeof v === "string" && v.trim()).join(separador);
  const empresa = cliente && unir([cliente.empresa, cliente.departamento], " - ");
  return (
    <>
      <div className="container detalle-cliente-contenedor">
        <h2 className="titulo-encabezado">
          {cliente ? unir([cliente.nombre, cliente.apellido1, cliente.apellido2], " ") : "Mediciones"}
        </h2>
        {empresa && <h3 className="titulo-encabezado">{empresa}</h3>}
      </div>
      <hr className="division" />
      <div className="container mediciones-cliente-contenedor">
        <div className="container mediciones-card">
          {!actual && <p role="status">Cargando mediciones…</p>}
          {actual?.error && <div role="alert">
            <p>No se pudieron cargar los datos de este cliente.</p>
            <button className="btn-registrar" onClick={() => reintentar(n => n + 1)}>Reintentar</button>
          </div>}
          {mediciones?.length === 0 && <p>No hay mediciones registradas para este cliente.</p>}
          {mediciones?.map((m, i) => (
            <CardMediciones key={m.id} id={m.id} articulo={String(m.articulo ?? "Medición")}
              fecha={String(m.fecha ?? "")} color={i % 2 ? "#6d949c" : "#94744C"} />
          ))}
        </div>
      </div>
      <hr className="division" />
      <div className="container botones-contenedor">
        <button className="btn-registrar" onClick={() => window.history.state?.idx > 0 ? navigate(-1) : navigate("/mediciones")}>Regresar</button>
        {cliente && puedeEditar(Cookies.get("role")) &&
          <Link className="btn-registrar" to={`/mediciones/registro/cliente/${userId}`}>Agregar</Link>}
      </div>
    </>
  );
}
