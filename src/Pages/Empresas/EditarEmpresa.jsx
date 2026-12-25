import { textechFetch, puedeEditar } from "../../textechHttp.js";
import { TEXTECH_API_ORIGIN } from "../../textechApiOrigin.js";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import Cookies from "js-cookie";
import { useNavigate, Link, useParams } from "react-router-dom";
import Logo from "../../Images/Logos/Icono (1).webp";

const EditarEmpresa = () => {
  const [empresa, setEmpresa] = useState([]);
  const [todasEmpresas, setTodasEmpresas] = useState([]);
  const { idEmpresa } = useParams();

  useEffect(() => {
    alertInvalidatePermission();
    limpiarEstado();
    obtenerEmpresas();
    detalleEmpresa(idEmpresa);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navigate = useNavigate();

  const token = Cookies.get("jwtToken");
  const role = Cookies.get("role");

  const validateUserPermission = () => {
    if (puedeEditar(role)){
      return true
    }

    return false
  }

  const alertInvalidatePermission = () => {
    if (!validateUserPermission()){
      Swal.fire(
        "Acceso denegado",
        "No tienes los permisos necesarios para realizar esta acción.",
        "info"
      ).then((result) => {
        if(result.isConfirmed){
          navigate("/inicio")
        }
        else{
          navigate("/inicio")
        }
      })

    }

  }

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setEmpresa({ ...empresa, [name]: value });
  };

  const obtenerEmpresas = () => {
    var myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${token}`);

    var requestOptions = {
        method: 'GET',
        headers: myHeaders,
        redirect: 'follow'
    };

    textechFetch((TEXTECH_API_ORIGIN + "/api/v1/empresas"), requestOptions)
        .then(response => response.json())
        .then(result => {
            if (result.hasOwnProperty("data")) {
                const { data } = result;
                setTodasEmpresas(data);
                //localStorage.setItem('empresas', JSON.stringify(data));
              } 
        })
        .catch(error => console.log('error', error));

  };

  const detalleEmpresa = (parametro) => {
    let empresaId = parseInt(parametro); 

    var myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      `Bearer ${token}`
    );

    var requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    }

    textechFetch(
      `${TEXTECH_API_ORIGIN}/api/v1/empresa/detalle/${empresaId}`,
      requestOptions
    )
      .then((response) => {
        return response.text(); // primero obtenemos el texto sin parsearlo como JSON
      })
      .then((text) => { // aquí podrías ver si es HTML
        try {
          const json = JSON.parse(text);
          setEmpresa(json.data);
        } catch (e) {
          console.error("La respuesta no es JSON válido:", e);
        }
      });
    
  }


  const handleInputChangeCedula = (event) => {
    const valorCedula = event.target.value;

    if (valorCedula.length >= 10) {
      const empresaExiste =
      todasEmpresas &&
      todasEmpresas.find(
          (item) => parseInt(item.cedula) === parseInt(valorCedula)
        );

      if (empresaExiste) {
        // Mostrar un mensaje de error
        Swal.fire(
          "Error!",
          "La cédula ya está asignada a una empresa",
          "error"
        );

        const resetearEstado = {
          nombre_empresa: '',
          razon_social: '',
          cedula: '',
          email: '',
          nombre_encargado: '',
          telefono_encargado: '',
          direccion: '',
          comentarios: 'NA',
        }

        setEmpresa(resetearEstado)
      } else {
        // La empresa no existe, actualizar el estado
        setEmpresa((prevInput) => ({ ...prevInput, cedula: valorCedula }));
      }
    } else {
      // Asegurarnos de manejar el caso cuando la longitud es menor a 10
      setEmpresa((prevInput) => ({ ...prevInput, cedula: valorCedula }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    peticionApi();
    limpiarEstado();
  };

  const limpiarEstado = () => {
    setEmpresa([]);
  };

  const peticionApi = () => {
    var myHeaders = new Headers();
    myHeaders.append(
      "Authorization",
      `Bearer ${token}`
    );

    var formdata = new FormData();
    formdata.append("nombre_empresa", empresa.nombre_empresa);
    formdata.append("razon_social", empresa.razon_social || 'NA');
    formdata.append("cedula", empresa.cedula);
    formdata.append("email", empresa.email);
    formdata.append("nombre_encargado", empresa.nombre_encargado);
    formdata.append("telefono_encargado", empresa.telefono_encargado);
    formdata.append("direccion", empresa.direccion || 'NA');
    formdata.append("comentarios", empresa.comentarios || 'NA');

    var requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: formdata,
      redirect: "follow",
    };

    textechFetch(
      `${TEXTECH_API_ORIGIN}/api/v1/empresas/editar/${idEmpresa}`,
      requestOptions
    )
      .then((response) => response.json())
      .then((result) => {
        const { status, error } = result;
          if (parseInt(status) === 200) {
            // Empresa creada con éxito
            Swal.fire(
              "Empresa modificada con éxito!",
              `Se ha a modificado información de ${empresa.nombre_empresa}!`,
              "success"
            ).then((result) => {
              if (result.isConfirmed) {
                // El usuario hizo clic en el botón "OK"
                navigate("/empresas");
              } else {
                // El usuario cerró el cuadro de diálogo sin hacer clic en el botón "OK"
                // Realiza alguna otra acción o maneja el caso en consecuencia
              }
            });
  
          } else {
            // Error al crear el cliente
            let mensajeError = '';
            for (const mensaje of error) {
              mensajeError += mensaje + "\n";
            }
            Swal.fire(
              "Error al modificar la empresa!",
              `${mensajeError}`,
              "error"
            );
          }
      })
      .catch((error) => console.log("error", error));
  };

  return (
    <React.Fragment>
     
        <h2 className="titulo-encabezado">Editar empresa</h2>
        <hr className="division"></hr>

        <div className="container form-contenedor">
          <form className="form-registro-clientes" onSubmit={handleSubmit}>
            <div className="div-inp">
              <label htmlFor="username">Empresa:</label>
              <input
                onChange={handleInputChange}
                defaultValue={empresa.nombre_empresa}
                type="text"
                name="nombre_empresa"
                id="nombre"
                autoComplete="nombre"
                required
              />
            </div>
            <div className="div-inp">
              <label htmlFor="username">Razón Social:</label>
              <input
                onChange={handleInputChange}
                defaultValue={empresa.razon_social}
                type="text"
                name="razon_social"
                id="razon_social"
                autoComplete="razon_social"
                required
              />
            </div>
            <div className="div-inp">
              <label htmlFor="password">Cédula:</label>
              <input
                onChange={handleInputChangeCedula}
                value={empresa.cedula}
                type="text"
                name="cedula"
                id="cedula"
                autoComplete="current-password"
                required
              />
            </div>
            <div className="div-inp">
              <label htmlFor="password">Correo electronico:</label>
              <input
                onChange={handleInputChange}
                defaultValue={empresa.email}
                type="text"
                name="email"
                id="cedula"
                autoComplete="current-password"
                required
              />
            </div>
            <div className="div-inp">
              <label htmlFor="password">Nombre del Encargado:</label>
              <input
                onChange={handleInputChange}
                value={empresa.nombre_encargado}
                type="text"
                name="nombre_encargado"
                id="cedula"
                autoComplete="current-password"
                required
              />
            </div>
            <div className="div-inp">
              <label htmlFor="password">Telefono:</label>
              <input
                onChange={handleInputChange}
                defaultValue={empresa.telefono_encargado}
                type="text"
                name="telefono_encargado"
                id="cedula"
                autoComplete="current-password"
                required
              />
            </div>

            <div className="div-inp">
              <label htmlFor="password">Dirección:</label>
              <textarea
                onChange={handleInputChange}
                value={empresa.direccion}
                id="txtArea"
                name="direccion"
                rows="5"
                cols="60"
              ></textarea>
            </div>

            <div className="div-inp">
              <label htmlFor="password">Observaciones:</label>
              <textarea
                onChange={handleInputChange}
                defaultValue={empresa.comentarios}
                id="txtArea"
                name="comentarios"
                rows="5"
                cols="60"
              ></textarea>
            </div>

            <div className="container botones-contenedor">
              <button className="btn-registrar" type="submit">
                Guardar
              </button>
              <Link to="/empresas">
                <button data-tt-action="back" className="btn-registrar">Regresar</button>
              </Link>
            </div>
          </form>

          <div className="container img-contenedor">
            <img className="isologo" src={Logo} alt="imagen" />
          </div>
        </div>
    
    </React.Fragment>
  );
};

export default EditarEmpresa;
