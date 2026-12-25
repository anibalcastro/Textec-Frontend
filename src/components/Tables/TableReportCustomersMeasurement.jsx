import TextecTable from "../TextecTable.jsx";
import React, { useState } from "react";

const TableReportCustomersMeasurement = ({ datos }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 60; // Número de mediciones por página

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const totalPages = Math.ceil(datos.length / itemsPerPage);

    let iterador = indexOfFirstItem;

    const handleClick = (page) => {
        setCurrentPage(page);
    };

    const formatDate = (fecha) => {
        const fechaObjeto = new Date(fecha);
        const año = fechaObjeto.getFullYear();
        const mes = ('0' + (fechaObjeto.getMonth() + 1)).slice(-2);
        const dia = ('0' + fechaObjeto.getDate()).slice(-2);
        return `${año}-${mes}-${dia}`;
      };

    return (
        <React.Fragment>
            <TextecTable cards id="tabla-reparacion" className="tabla-medidas">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nombre</th>
                        <th>Prenda</th>
                        <th>Empresa</th>
                        <th>Fecha</th>
                    </tr>
                </thead>
                <tbody>
                    {datos &&
                        datos.slice(indexOfFirstItem, indexOfLastItem).map((dato, index) => (
                            <tr key={index}>
                                <td>{iterador + index + 1}</td>
                                <td>{`${dato.nombre} ${dato.apellido1} ${dato.apellido2}`}</td>
                                <td>{dato.articulo}</td>
                                <td>{dato.empresa}</td>
                                <td>{formatDate(dato.created_at)}</td>
                            </tr>
                        ))}
                </tbody>
            </TextecTable>

            <div className="pagination">
                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                        key={index}
                        className={currentPage === index + 1 ? "active" : ""}
                        onClick={() => handleClick(index + 1)}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>
        </React.Fragment>
    );
};

export default TableReportCustomersMeasurement;
