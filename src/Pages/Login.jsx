import React, { useState } from "react";
import Cookies from "js-cookie";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import { textechFetch } from "../textechHttp.js";
import { TEXTECH_API_ORIGIN } from "../textechApiOrigin.js";
import marca from "../Images/Logos/Icono.webp";
import "./TextecInicio.css";

export default function Login() {
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function entrar(event) {
    event.preventDefault();
    if (pending) return;
    const body = new FormData(event.currentTarget);
    body.set("email", body.get("email").trim());
    setPending(true);
    setError("");
    try {
      const res = await textechFetch(TEXTECH_API_ORIGIN + "/api/v1/login", { method: "POST", body });
      const { token, status, role } = await res.json();
      if (!res.ok || Number(status) !== 200 || !token) {
        setError("Revisá el correo y la contraseña e intentá de nuevo.");
        return;
      }
      Cookies.set("jwtToken", token, { expires: 7 });
      if (role) Cookies.set("role", role, { expires: 7 });
      else Cookies.remove("role");
      window.location.replace("/");
    } catch {
      setError("No se pudo iniciar sesión. Intentá de nuevo en unos segundos.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="tx tx-login" lang="es" aria-label="Acceso a Textec">
      <div className="tx-panel">
        <div className="tx-brand"><img src={marca} alt="" />TEX TEC</div>
        <form onSubmit={entrar} aria-busy={pending}>
          <span className="tx-caption">Portal interno</span>
          <h1>Iniciar sesión</h1>
          <p>Ingresá con tu cuenta de Textec.</p>
          <label htmlFor="username">Correo electrónico</label>
          <div className="tx-field">
            <FiMail aria-hidden="true"/>
            <input type="email" id="username" name="email" placeholder="nombre@empresa.com" autoComplete="username" required />
          </div>
          <label htmlFor="password">Contraseña</label>
          <div className="tx-field">
            <FiLock aria-hidden="true"/>
            <input id="password" type={visible ? "text" : "password"} name="password" placeholder="Tu contraseña" autoComplete="current-password" required />
            <button type="button" aria-label={visible ? "Ocultar contraseña" : "Mostrar contraseña"} onClick={() => setVisible(!visible)}>
              {visible ? <FiEyeOff/> : <FiEye/>}
            </button>
          </div>
          {error && <div role="alert">{error}</div>}
          <button className="tx-button" type="submit" disabled={pending}>
            {pending ? "Ingresando…" : "Ingresar"} <FiArrowRight/>
          </button>
        </form>
        <small>Textec Uniformes &nbsp; · &nbsp; Costa Rica</small>
      </div>
      <div className="tx-fabric" aria-hidden="true">
        <div><span>Textec Uniformes</span><strong>Del taller a la entrega.</strong></div>
      </div>
    </section>
  );
}
