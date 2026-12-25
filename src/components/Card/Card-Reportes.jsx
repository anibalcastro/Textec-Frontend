import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiScissors, FiPieChart, FiUsers, FiDollarSign, FiBox, FiTrendingUp } from "react-icons/fi";

const icons = {
  "/reporte/mediciones/clientes/empresa": FiScissors,
  "/reporte/ventas": FiTrendingUp,
  "/reporte/saldos_pendientes": FiDollarSign,
  "/reporte/inventario": FiBox,
  "/reporte/producto_vendido": FiPieChart,
  "/reporte/clientes": FiUsers
};
export default function CardReports({titulo, descripcion, link}) {
  const Icon = icons[link] || FiPieChart;
  return <Link className="tt-report" to={link}>
    <i><Icon/></i><FiArrowUpRight/>
    <strong>{titulo}</strong>
    {descripcion && <small>{descripcion}</small>}
  </Link>;
}
