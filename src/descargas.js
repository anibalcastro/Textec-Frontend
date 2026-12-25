import { textechFetch } from "./textechHttp";
import { TEXTECH_API_ORIGIN } from "./textechApiOrigin";
import Swal from "sweetalert2";

export async function guardarDocumento(response, fallback = "Reporte.pdf", pdf = true) {
  const type = (response.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase();
  if (!response.ok || type !== (pdf ? "application/pdf" : "application/octet-stream")) {
    throw new Error("Respuesta de descarga inválida");
  }
  const blob = await response.blob();
  if (!blob.size || (pdf && await blob.slice(0,5).text() !== "%PDF-")) throw new Error("Documento inválido");
  const disposition = response.headers.get("Content-Disposition") || "";
  let name;
  if (pdf) {
    const utf = /filename\*\s*=\s*UTF-8''([^;]+)/i.exec(disposition);
    const ascii = /filename\s*=\s*"([^"]+)"/i.exec(disposition);
    name = ascii?.[1] || "Textec_Documento.pdf";
    if (utf) {
      try { name = decodeURIComponent(utf[1].trim()); } catch { /* usar nombre alternativo */ }
    }
    if (!/^Textec_[\p{L}\p{M}\p{N} ._()\-]+\.pdf$/u.test(name)) name = "Textec_Documento.pdf";
  } else {
    const match = /filename="?([a-z0-9_.-]+)"?/i.exec(disposition);
    name = String(match?.[1] || fallback).replace(/[^a-zA-Z0-9_. -]/g,"_");
  }
  const href = URL.createObjectURL(blob);
  const link = document.createElement("a");
  try {
    link.download = name;
    link.href = href;
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(href), 60000);
  }
}
export function falloDescarga() {
  return Swal.fire("Descarga no disponible","Revisá tu sesión, los permisos y la disponibilidad del documento.","warning");
}
export async function descargarAdjunto(orderId,item) {
  try {
    if (!/^\d+$/.test(orderId) || !/^\d+$/.test(item.id)) throw new Error();
    const res = await textechFetch(TEXTECH_API_ORIGIN+"/api/v1/files/descarga/"+orderId+"/"+item.id,{cache:"no-store"});
    await guardarDocumento(res,item.nombreArchivo,false);
  } catch { await falloDescarga(); }
}
