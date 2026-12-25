import { useLocation } from "react-router-dom";
import { FiCalendar, FiChevronRight, FiX } from "react-icons/fi";
import "../../Pages/TextecInicio.css";
import "../../TextecGlobal.css";
import React, { useState } from "react";
import {
  FaHome,
  FaBars,
  FaCity,
  FaUserAlt,
  FaCashRegister,
  FaClipboardList,
  FaCropAlt,
  FaChartLine,
  FaCube,
  FaCalendar,
} from "react-icons/fa";
import { BsTools } from "react-icons/bs";
import { GiRolledCloth, GiClothes } from "react-icons/gi";
import { FiLogOut } from "react-icons/fi";

import logo from "../../Images/Logos/Icono.webp";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

import { NavLink } from "react-router-dom";

const Sidebar = ({ children }) => {
  const navigate = useNavigate();
  const role = Cookies.get("role");
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);
  const menuItemAdmin = [
    {
      path: "/",
      name: "Inicio",
      icon: <FaHome />,
    },
    {
      path: "/clientes",
      name: "Clientes",
      icon: <FaUserAlt />,
    },
    {
      path: "/empresas",
      name: "Empresas",
      icon: <FaCity />,
    },
    {
      path: "/mediciones",
      name: "Mediciones",
      icon: <FaCropAlt />,
    },
    {
      path: "/productos",
      name: "Productos",
      icon: <GiClothes />,
    },
    {
      path: "/orden",
      name: "Pedidos",
      icon: <FaClipboardList />,
    },
    {
      path: "/pagos",
      name: "Pagos",
      icon: <FaCashRegister />,
    },
    {
      path: "/reparaciones",
      name: "Reparar",
      icon: <BsTools />,
    },
    {
      path: "/proveedores",
      name: "Proveedores",
      icon: <FaCube />,
    },
    {
      path: "/inventario",
      name: "Inventario",
      icon: <GiRolledCloth />,
    },
    {
      path: "/reportes",
      name: "Reportes",
      icon: <FaChartLine />,
    },
    {
      path: "/calendario",
      name: "Calendario",
      icon: <FaCalendar />,
    },
  ];
  const menuItemColaborator = [
    {
      path: "/",
      name: "Inicio",
      icon: <FaHome />,
    },
    {
      path: "/clientes",
      name: "Clientes",
      icon: <FaUserAlt />,
    },
    {
      path: "/empresas",
      name: "Empresas",
      icon: <FaCity />,
    },
    {
      path: "/mediciones",
      name: "Mediciones",
      icon: <FaCropAlt />,
    },
    {
      path: "/productos",
      name: "Productos",
      icon: <GiClothes />,
    },
    {
      path: "/orden",
      name: "Pedidos",
      icon: <FaClipboardList />,
    },
    {
      path: "/pagos",
      name: "Pagos",
      icon: <FaCashRegister />,
    },
    {
      path: "/reparaciones",
      name: "Reparar",
      icon: <BsTools />,
    },
    {
      path: "/proveedores",
      name: "Proveedores",
      icon: <FaCube />,
    },
    {
      path: "/inventario",
      name: "Inventario",
      icon: <GiRolledCloth />,
    },
    {
      path: "/calendario",
      name: "Calendario",
      icon: <FaCalendar />,
    },
  ];

  const menuItemExpect = [
    {
      path: "/",
      name: "Inicio",
      icon: <FaHome />,
    },
    {
      path: "/clientes",
      name: "Clientes",
      icon: <FaUserAlt />,
    },
    {
      path: "/empresas",
      name: "Empresas",
      icon: <FaCity />,
    },
    {
      path: "/mediciones",
      name: "Mediciones",
      icon: <FaCropAlt />,
    },
    {
      path: "/orden",
      name: "Pedidos",
      icon: <FaClipboardList />,
    },
    {
      path: "/reparaciones",
      name: "Reparar",
      icon: <BsTools />,
    },
    {
      path: "/inventario",
      name: "Inventario",
      icon: <GiRolledCloth />,
    },
    {
      path: "/calendario",
      name: "Calendario",
      icon: <FaCalendar />,
    },
  ];

  const exit = () => {
    Cookies.remove("jwtToken");
    Cookies.remove("role");
    localStorage.clear();
    navigate("/");
    window.location.replace("/");
  };

  const isAdmin = role === "Admin";
  const isColaborator = role === "Colaborador";
  const isEspectador = role === "Visor";

  const menu = isAdmin ? menuItemAdmin : isColaborator ? menuItemColaborator : isEspectador ? menuItemExpect : [];
  const { pathname } = useLocation();
  const [small, setSmall] = React.useState(() => window.matchMedia("(max-width: 900px)").matches);
  const home = pathname === "/" || pathname === "/inicio";
  const opener = React.useRef(null);
  const close = React.useRef(null);
  const rail = React.useRef(null);
  const view = React.useRef(null);
  const date = new Date().toLocaleDateString("es-CR", {day:"numeric", month:"long", year:"numeric", timeZone:"America/Costa_Rica"});
  const modulePath = pathname.split("/")[1];
  const category = pathname.endsWith("/pagos") ? "pagos" : ({empresa:"empresas",producto:"productos",proveedor:"proveedores",reparacion:"reparaciones",reporte:"reportes",semana:"calendario",categorias:"inventario",inicio:""})[modulePath] ?? modulePath;
  const active = menu.find(item => item.path === "/" + category);
  React.useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const resize = () => { setSmall(media.matches); setIsOpen(false); };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  React.useEffect(() => {
    if (small) setIsOpen(false);
  }, [pathname, small]);
  React.useEffect(() => {
    if (!small || !isOpen) return;
    const main = view.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    main.inert = true;
    close.current?.focus();
    const escape = event => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "Tab") {
        const els = rail.current?.querySelectorAll("a,button");
        if (!els?.length) return;
        if (event.shiftKey && document.activeElement === els[0]) {
          event.preventDefault(); els[els.length-1].focus();
        } else if (!event.shiftKey && document.activeElement === els[els.length-1]) {
          event.preventDefault(); els[0].focus();
        }
      }
    };
    document.addEventListener("keydown",escape);
    return () => {
      main.inert = false;
      document.body.style.overflow = previous;
      document.removeEventListener("keydown",escape);
      opener.current?.focus({preventScroll:true});
    };
  }, [small,isOpen]);

  return <div className={'tt-shell'+(isOpen?' tt-open':'')} lang="es">
    {small && isOpen && <div className="tt-shade" aria-hidden="true" onClick={() => setIsOpen(false)}/>}
    <nav ref={rail} id="tt-navigation" className="tt-rail" aria-label="Menú principal" hidden={small && !isOpen}>
      <div className="tt-rail-head">
        {isOpen && <span>TEX TEC</span>}
        <button ref={close} type="button" onClick={toggle} aria-label={isOpen?"Cerrar menú":"Expandir menú"} aria-expanded={isOpen}>
          {isOpen ? <FiX/> : <FaBars/>}
        </button>
      </div>
      {menu.map(item => <NavLink key={item.path} to={item.path} end={item.path==="/"}
        aria-label={item.name} title={item.name} onClick={() => {if(small) setIsOpen(false)}}
        className={item===active?"tt-current":"tt-entry"}>
        {item.icon}{isOpen && <span>{item.name}</span>}
      </NavLink>)}
      <button type="button" className="tt-exit" title="Salir" aria-label="Salir" onClick={exit}>
        <FiLogOut/>{isOpen && <span>Salir</span>}
      </button>
    </nav>
    <main className="tt-main" ref={view}>
      <div className="tt-frame">
        <header className="tx tx-top tt-top">
          <div className="tt-left">
            {small && <button className="tt-menu" type="button" aria-label="Abrir menú" aria-controls="tt-navigation"
              aria-expanded={isOpen} ref={opener} onClick={toggle}><FaBars/></button>}
            <NavLink to="/" className="tx-brand" aria-label="Inicio de Textec"><img src={logo} alt=""/>TEX TEC</NavLink>
          </div>
          <div className="tx-user"><span><FiCalendar/>{date}</span><b>{isAdmin ? "Administrador" : isColaborator || isEspectador ? role : "Sin rol"}</b></div>
        </header>
        {!home && <nav className="tt-trail" aria-label="Ubicación">
          <NavLink to="/">Inicio</NavLink><FiChevronRight/>
          {active && active.path!==pathname ? <><NavLink to={active.path}>{active.name}</NavLink><FiChevronRight/><span>{modulePath==="categorias"?"Categorías":pathname.includes("editar")?"Edición":/regist|entrada|salida/.test(pathname)?"Registro":"Detalle"}</span></> : <span>{active?.name || "Textec"}</span>}
        </nav>}
        <div className={home?"tt-start":"tt-page"}>{children}</div>
      </div>
    </main>
  </div>;
};

export default Sidebar;
