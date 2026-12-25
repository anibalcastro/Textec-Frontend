import TablaRemota from "../../components/TablaRemota";
import { textechFetch } from "../../textechHttp.js";
import { TEXTECH_API_ORIGIN } from "../../textechApiOrigin.js";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import FilterOrders from "../../components/Filters/Filter-orders";


const Orders = () => {
  // State to store products
  const [orders, setOrders] = useState([]);
  //Token activo
  const token = Cookies.get("jwtToken");
  const role = Cookies.get("role");

  useEffect(() => {
    const fetchOrders = () => {
      var myHeaders = new Headers();
      myHeaders.append("Authorization", `Bearer ${token}`);

      var requestOptions = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow",
      };

      textechFetch((TEXTECH_API_ORIGIN + "/api/v1/ordenes"), requestOptions)
        .then((response) => response.json())
        .then((result) => {
          if (result.hasOwnProperty("ordenes")) {
            const { ordenes } = result;
            setOrders(ordenes);
            console.log(ordenes)
          }
        })
        .catch((error) => console.log("error", error));
    };

    fetchOrders();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const validatePermissions = () => {
    if (role === "Admin" || role === "Colaborador") {
      return true;
    }

    return false;
  };

  const contributorPermissions = validatePermissions();


  return (
    <React.Fragment>
      <h2 className="titulo-encabezado">Orden de pedidos</h2>
      <hr className="division"></hr>

      <div className="container mediciones-filtro">
        {contributorPermissions && (
          <Link to="/orden/registro">
            <button className="btn-registrar">Crear Orden</button>
          </Link>
        )}
      </div>

      <FilterOrders datos={orders} showMonto={false} />
    </React.Fragment>
  );
};

export default function Listado(){return <TablaRemota tipo="ordenes" Anterior={Orders}/>;}
