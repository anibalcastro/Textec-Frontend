import TextecTable from "../TextecTable.jsx";
import React, { useState } from "react";

const TableSales = ({ datos }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 60; // Número de mediciones por página

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const totalPages = Math.ceil(datos.length / itemsPerPage);

    let iterador = indexOfFirstItem;

    const handleClick = (page) => {
        setCurrentPage(page);
    };

    const formatCurrencyCRC = new Intl.NumberFormat("es-CR", {
        style: "currency",
        currency: "CRC",
      });

    return (
        <React.Fragment>
            <TextecTable cards id="tabla-reparacion" className="tabla-medidas">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Fecha</th>
                        <th>Monto Facturado</th>
                        <th>Monto Pagado</th>
                    </tr>
                </thead>
                <tbody>
                    {datos &&
                        datos.slice(indexOfFirstItem, indexOfLastItem).map((dato, index) => (
                            <tr key={index}>
                                <td>{iterador + index + 1}</td>
                                <td>{dato.fecha}</td>
                                <td>{formatCurrencyCRC.format(dato.monto_facturado)}</td>
                                <td>{formatCurrencyCRC.format(dato.monto_pagado)}</td>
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

export default TableSales;
