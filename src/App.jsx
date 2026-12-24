import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Cookies from "js-cookie";
import jwtDecode from 'jwt-decode';
import Sidebar from "./components/Sidebar/Sidebar";

import "./App.css";


import Login from "./Pages/Login";









//import RegistroMedicion from "./Pages/Mediciones/RegistroMedicion";























































import { lazy as TextechLazy, Suspense as TextechSuspense } from "react";

const Inicio = TextechLazy(() => import("./Pages/Dashboard"));
const Clientes = TextechLazy(() => import("./Pages/Clientes/Clientes"));
const RegistroCliente = TextechLazy(() => import("./Pages/Clientes/RegistroClientes"));
const ModificarCliente = TextechLazy(() => import("./Pages/Clientes/ModificarCliente"));
const DetalleCliente = TextechLazy(() => import("./Pages/Clientes/DetalleCliente"));
const Medidas = TextechLazy(() => import("./Pages/Mediciones/Medidas"));
const DetalleMedicion = TextechLazy(() => import("./Pages/Mediciones/DetalleMedicion"));
const RegistroMedicionCliente = TextechLazy(() => import("./Pages/Mediciones/RegistroMedicionCliente"));
const ModificarMedicion = TextechLazy(() => import("./Pages/Mediciones/ModificarMedicion"));
const DetalleClienteMediciones = TextechLazy(() => import("./Pages/Mediciones/DetalleClienteMedicion"));
const Empresas = TextechLazy(() => import("./Pages/Empresas/Empresas"));
const RegistroEmpresa = TextechLazy(() => import("./Pages/Empresas/RegistroEmpresa"));
const EditarEmpresa = TextechLazy(() => import("./Pages/Empresas/EditarEmpresa"));
const DetalleEmpresa = TextechLazy(() => import("./Pages/Empresas/DetalleEmpresa"));
const Product = TextechLazy(() => import("./Pages/Productos/Products"));
const CreateProduct = TextechLazy(() => import("./Pages/Productos/CreateProduct"));
const ProductDetail = TextechLazy(() => import("./Pages/Productos/ProductDetail"));
const EditProduct = TextechLazy(() => import("./Pages/Productos/EditProduct"));
const Orders = TextechLazy(() => import("./Pages/OrdenPedido/Orders"));
const CreateOrder = TextechLazy(() => import("./Pages/OrdenPedido/CreateOrder"));
const OrderDetail = TextechLazy(() => import("./Pages/OrdenPedido/OrderDetail"));
const EditOrder = TextechLazy(() => import("./Pages/OrdenPedido/EditOrder"));
const Payments = TextechLazy(() => import("./Pages/Pagos/Payments"));
const DetailPayment = TextechLazy(() => import("./Pages/Pagos/DetailPayments"));
const Repairs = TextechLazy(() => import("./Pages/Reparaciones/Repair"));
const CreateRepair = TextechLazy(() => import("./Pages/Reparaciones/CreateRepair.jsx"));
const EditRepair = TextechLazy(() => import("./Pages/Reparaciones/EditRepair"));
const DetailRepair = TextechLazy(() => import("./Pages/Reparaciones/DetailRepair.jsx"));
const Supplier = TextechLazy(() => import("./Pages/Proveedor/Supplier"));
const CreateSupplier = TextechLazy(() => import("./Pages/Proveedor/CreateSupplier"));
const EditSupplier = TextechLazy(() => import("./Pages/Proveedor/EditSupplier"));
const SupplierDetail = TextechLazy(() => import("./Pages/Proveedor/SupplierDetail"));
const CreateProductSuplier = TextechLazy(() => import("./Pages/Proveedor/Productos/CreateProduct"));
const EditProductSuplier = TextechLazy(() => import("./Pages/Proveedor/Productos/EditProduct"));
const Inventory = TextechLazy(() => import("./Pages/Inventario/Inventory.jsx"));
const InputInventory = TextechLazy(() => import("./Pages/Inventario/InputInventory.jsx"));
const OutputInventory = TextechLazy(() => import("./Pages/Inventario/OutputInventory.jsx"));
const EditInventory = TextechLazy(() => import("./Pages/Inventario/EditInventory.jsx"));
const Categories = TextechLazy(() => import("./Pages/Categorias/Categories.jsx"));
const Reportes = TextechLazy(() => import("./Pages/Reportes/Reportes.jsx"));
const CustomerMeasurements = TextechLazy(() => import("./Pages/Reportes/CustomerMeasurements.jsx"));
const ReportSales = TextechLazy(() => import("./Pages/Reportes/ReportSales.jsx"));
const AccountsReceivable = TextechLazy(() => import("./Pages/Reportes/AccountsReceivable.jsx"));
const ReportInventory = TextechLazy(() => import("./Pages/Reportes/ReportInventory.jsx"));
const BestProductSelling = TextechLazy(() => import("./Pages/Reportes/BestProductSelling.jsx"));
const ReportCustomers = TextechLazy(() => import("./Pages/Reportes/ReportCustomers.jsx"));
const CreatePerson = TextechLazy(() => import("./Pages/Personas/CreatePerson.jsx"));
const Calendar = TextechLazy(() => import("./Pages/Calendar/Calendar.jsx"));
const AddActivity = TextechLazy(() => import("./Pages/Calendar/AddActivity.jsx"));
const NoEncotrada = TextechLazy(() => import("./Pages/NoEncontrada"));


//import { useEffect, useState } from "react";

function App() {

  const token = Cookies.get("jwtToken"); 
  //const [listaClientes, setListaClientes] = useState([]);
  

  /*
  useEffect(() => {
    const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  
    /*
    const solicitudClientesApi = async () => {
      try {
        var myHeaders = new Headers();
        myHeaders.append("Authorization", `Bearer ${token}`);
  
        var requestOptions = {
          method: 'GET',
          headers: myHeaders,
          redirect: 'follow'
        };
  
        const response = await fetch("https://api.textechsolutionscr.com/api/v1/clientes", requestOptions);
        const result = await response.json();
  
        if (result.hasOwnProperty("data")) {
          const { data } = result;
          setListaClientes(data);
        } else {
          //console.log("La respuesta de la API no contiene la propiedad 'data'");
          // Mostrar mensaje de error o realizar otra acción
        }
      } catch (error) {
        console.log('error', error);
      }
    };
  
    const fetchData = async () => {
      await delay(1000);
      await solicitudClientesApi();
    };
  
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  
   const intervaloValidacion = setInterval(validarToken(token), 6000); // Validar el token cada 1 minuto (60000 milisegundos)

    return () => {
      clearInterval(intervaloValidacion); // Limpiar el intervalo cuando el componente se desmonte
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  */

  

  const validarToken = (token) => {
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        //console.log('Decode ',decodedToken);
        const currentTime = Date.now() / 1000; // Tiempo actual en segundos
  
        // Verifica si el token ha expirado
        if (decodedToken.exp < currentTime) {
          // El token ha expirado, requerir autenticación
          console.log('Token expiró')
          return false;
        }
  
        // Verifica si el token contiene los datos necesarios para la autenticación
        // Por ejemplo, puedes verificar si contiene un identificador de usuario
  
        // Si el token pasa todas las validaciones, devuelve true
        return true;
      } catch (error) {
        // Error al decodificar el token
        console.log(`error ${error}`)
        return false;
      }
    }
  
    // Si no hay token, requerir autenticación
    return false;
  };
  
  const mostrarContenido = validarToken(token);

  return (
    <Router>
       
        {mostrarContenido ? (
          
              <Sidebar >
                <Routes>
                  <Route exact path="/" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Inicio /></TextechSuspense>} />
                  <Route exact path="/inicio" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Inicio /></TextechSuspense>} />
                  
                  <Route exact path="/clientes" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Clientes /></TextechSuspense>} />
                  <Route exact path="/clientes/registro" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><RegistroCliente /></TextechSuspense>} />
                  <Route exact path="/clientes/editar/:userId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><ModificarCliente /></TextechSuspense>} />
                  <Route exact path="/clientes/:userId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><DetalleCliente /></TextechSuspense>} />

                  <Route exact path="/empresas" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Empresas /></TextechSuspense>} />
                  <Route exact path="/empresas/registro" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><RegistroEmpresa /></TextechSuspense>} />
                  <Route exact path="/empresa/editar/:idEmpresa" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><EditarEmpresa /></TextechSuspense>} />
                  <Route exact path="/empresa/:idEmpresa" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><DetalleEmpresa /></TextechSuspense>} />
                  
                  <Route exact path="/mediciones" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Medidas /></TextechSuspense>} />
                  <Route exact path="/mediciones/:idDetalle" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><DetalleMedicion /></TextechSuspense>}/>
                  <Route exact path="/mediciones/editar/:medicionId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><ModificarMedicion /></TextechSuspense>} />
                  <Route exact path="/mediciones/cliente/:userId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><DetalleClienteMediciones /></TextechSuspense>} />
                  <Route exact path="/mediciones/registro/cliente/:userId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><RegistroMedicionCliente /></TextechSuspense>} />
                  
                  <Route exact path="/productos" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Product /></TextechSuspense>} />
                  <Route exact path="/productos/registro" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><CreateProduct /></TextechSuspense>} />
                  <Route exact path="/producto/:productId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><ProductDetail /></TextechSuspense>} />
                  <Route exact path="/producto/editar/:productId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><EditProduct /></TextechSuspense>} />

                  <Route exact path="/orden" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Orders /></TextechSuspense>} />
                  <Route exact path="/orden/registro" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><CreateOrder /></TextechSuspense>} />
                  <Route exact path="/orden/:ordenId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><OrderDetail /></TextechSuspense>} />
                  <Route exact path="/orden/editar/:ordenId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><EditOrder /></TextechSuspense>} />

                  <Route exact path="/pagos" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Payments /></TextechSuspense>} />
                  <Route exact path="/:tipo/:id/pagos" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><DetailPayment /></TextechSuspense>} />
                  
                  <Route exact path="/reparaciones" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Repairs /></TextechSuspense>} />
                  <Route exact path="/reparacion/:repairId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><DetailRepair /></TextechSuspense>} />
                  <Route exact path="/reparaciones/registrar" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><CreateRepair /></TextechSuspense>} />
                  <Route exact path="/reparacion/editar/:repairId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><EditRepair /></TextechSuspense>} />

                  <Route exact path="/proveedores" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Supplier /></TextechSuspense>} />
                  <Route exact path="/proveedores/registrar" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><CreateSupplier /></TextechSuspense>} /> 
                  <Route exact path="/proveedores/:supplierId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><SupplierDetail /></TextechSuspense>} /> 
                  <Route exact path="/proveedor/editar/:supplierId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><EditSupplier /></TextechSuspense>} /> 
                  <Route exact path="/proveedor/productos/registrar/:supplierId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><CreateProductSuplier /></TextechSuspense>} /> 
                  <Route exact path="/proveedor/productos/editar" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><EditProductSuplier /></TextechSuspense>} /> 

                  <Route exact path="/inventario" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Inventory /></TextechSuspense>} />  
                  <Route exact path="/inventario/entrada" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><InputInventory /></TextechSuspense>} />  
                  <Route exact path="/inventario/salida" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><OutputInventory /></TextechSuspense>} />  
                  <Route exact path="/inventario/editar/:inventarioId" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><EditInventory /></TextechSuspense>} />  
                  
                  <Route exact path="/categorias" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Categories /></TextechSuspense>} />  
      
                  <Route exact path="/reportes" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Reportes /></TextechSuspense>} />
                  <Route exact path="/reporte/mediciones/clientes/empresa" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><CustomerMeasurements /></TextechSuspense>} />
                  <Route exact path="/reporte/ventas" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><ReportSales /></TextechSuspense>} />
                  <Route exact path="/reporte/saldos_pendientes" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><AccountsReceivable /></TextechSuspense>} />
                  <Route exact path="/reporte/inventario" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><ReportInventory /></TextechSuspense>} />
                  <Route exact path="/reporte/producto_vendido" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><BestProductSelling /></TextechSuspense>} />
                  <Route exact path="/reporte/clientes" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><ReportCustomers /></TextechSuspense>} />
                  
                  <Route exact path="/orden/:ordenId/registrar/persona" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><CreatePerson /></TextechSuspense>} /> 

                  <Route exact path="/calendario" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><Calendar /></TextechSuspense>} />
                  <Route exact path="/semana/actividades/:idWeek" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><AddActivity /></TextechSuspense>} />

                  <Route exact path="*" element={<TextechSuspense fallback={<span role="status">Cargando…</span>}><NoEncotrada /></TextechSuspense>} />
                </Routes>
                </Sidebar>
                
        ) : (
          <Login />
        )}
    </Router>
  );
}

export default App;
