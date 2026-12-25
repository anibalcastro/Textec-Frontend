import React, {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import Cookies from "js-cookie";
import TextecTable from "./TextecTable";
import {textechFetch,puedeEditar} from "../textechHttp";
import {TEXTECH_API_ORIGIN} from "../textechApiOrigin";
import "./Listado.css";

const name = {nombre:"Nombre",cedula:"Cédula",empresa:"Empresa"};
const order = {titulo:"Título",empresa:"Empresa",estado:"Estado"};
const screens = {
  clientes:["Clientes","clientes","clientes/registro","clientes",{...name,departamento:"Departamento"}],
  mediciones:["Mediciones","clientes",null,"mediciones/cliente",name],
  empresas:["Empresas","empresas","empresas/registro","empresa",{nombre_empresa:"Empresa",email:"Correo"}],
  productos:["Productos","productos","productos/registro","producto",{nombre_producto:"Producto",descripcion:"Descripción",precio_unitario:"Precio con IVA"}],
  ordenes:["Orden de pedidos","ordenes","orden/registro","orden",{...order,pizarra:"Pizarra",tela:"Telas",fecha_orden:"Fecha"}],
  reparaciones:["Reparaciones","reparaciones","reparaciones/registrar","reparacion",{...order,fecha:"Fecha"}]
};
function display(row,k){
  const v=row[k];
  if(k==="nombre")return [v,row.apellido1,row.apellido2].filter(Boolean).join(" ");
  if(k==="estado")return <span className="tt-status" data-state={v}>{v}</span>;
  if(["tela","pizarra"].includes(k))return Number(v)?"Sí":"No";
  if(v==null||v==="")return k==="empresa"?"Sin empresa":"—";
  if(k.startsWith("fecha"))return String(v).slice(0,10).split("-").reverse().join("/");
  if(k==="precio_unitario")return "₡"+v;
  return String(v);
}
export default function TablaRemota({tipo,Anterior}){
  const [title,api,create,detail,columns]=screens[tipo];
  const role=Cookies.get("role");
  const allowed=Cookies.get("jwtToken") && (puedeEditar(role)||(role==="Visor"&&tipo!=="productos"));
  const fields=Object.keys(columns).filter(k=>!["fecha","fecha_orden","pizarra","tela","precio_unitario"].includes(k));
  const key="textec.lista."+tipo+"."+role;
  const [args,setArgs]=useState(()=>{
    let last={};
    try{last=JSON.parse(sessionStorage.getItem(key))||{}}catch{}
    return {campo:fields.includes(last.campo)?last.campo:fields[0],q:typeof last.q==="string"?last.q:"",orden:last.orden||"nuevo",page:last.page||1,limite:last.limite||30};
  });
  const [state,set]=useState({busy:true});
  const [attempt,retry]=useState(0);
  const update=p=>{set({busy:true});setArgs(old=>({...old,page:1,...p}))};
  useEffect(()=>{
    if(!allowed)return;
    try{sessionStorage.setItem(key,JSON.stringify(args))}catch{}
    const abort=new AbortController();
    const timer=setTimeout(async()=>{
      try{
        const url=TEXTECH_API_ORIGIN+"/api/v1/"+api+"?"+new URLSearchParams({...args,listado:"1"});
        const res=await textechFetch(url,{signal:abort.signal});
        if(!res.ok)throw Error();
        const body=await res.json();
        if(abort.signal.aborted)return;
        if(!body.meta?.paginas){set({legacy:true});return}
        if(!Array.isArray(body.data))throw Error();
        if(args.page>body.meta.paginas){setArgs({...args,page:body.meta.paginas});return}
        set({rows:body.data,...body.meta});
      }catch{if(!abort.signal.aborted)set({error:true})}
    },args.q?270:20);
    return ()=>{clearTimeout(timer);abort.abort()};
  },[args,attempt,api,key,allowed]);
  if(!allowed||state.legacy)return <Anterior/>;
  const change=field=>e=>update({[field]:e.target.value});
  const go=page=>{update({page});window.scrollTo(0,0)};
  return <>
    <h2 className="titulo-encabezado">{title}</h2><hr className="division"/>
    {create&&puedeEditar(role)&&<div className="container mediciones-filtro"><Link to={"/"+create}><button className="btn-registrar">{tipo==="ordenes"?"Crear orden":"Registrar"}</button></Link></div>}
    <div className="tl-tools">
      <input type="search" className="filtro-pedidos" maxLength={100} aria-label="Buscar" placeholder={"Buscar por "+columns[args.campo].toLowerCase()} value={args.q} onChange={change("q")}/>
      <select aria-label="Buscar por" value={args.campo} onChange={change("campo")}>{fields.map(k=><option key={k} value={k}>{columns[k]}</option>)}</select>
      <select aria-label="Orden" value={args.orden} onChange={change("orden")}><option value="nuevo">Más recientes</option><option value="anterior">Más antiguos</option><option value="az">A – Z</option><option value="za">Z – A</option></select>
      <select aria-label="Filas por página" value={args.limite} onChange={change("limite")}>{[15,30,60].map(n=><option key={n} value={n}>{n} filas</option>)}</select>
    </div>
    {tipo==="reparaciones"&&["nuevo","anterior"].includes(args.orden)&&<small>Primero se muestran las reparaciones en taller.</small>}
    {state.busy?<div role="status" className="tl-pending">Cargando {title.toLowerCase()}…</div>:state.error?<p role="alert">No se pudo cargar la lista. <button onClick={()=>{set({busy:true});retry(attempt+1)}}>Reintentar</button></p>:!state.total?<p role="status">No hay resultados. {args.q&&<button onClick={()=>update({q:""})}>Limpiar búsqueda</button>}</p>:<>
      <TextecTable cards className="tabla-medidas" id={"tabla-"+tipo}>
        <thead><tr><th>#</th>{Object.entries(columns).map(([k,label])=><th key={k}>{label}</th>)}</tr></thead>
        <tbody>{state.rows.map(row=><tr key={row.id}><td>{row.id}</td>{Object.keys(columns).map((k,i)=><td key={k}>{i===0?<Link className="link-nombre" to={"/"+detail+"/"+row.id}>{display(row,k)}</Link>:display(row,k)}</td>)}</tr>)}</tbody>
      </TextecTable>
      <nav aria-label="Paginación" className="tl-pages">
        <span aria-live="polite">{(state.pagina-1)*args.limite+1}–{Math.min(state.pagina*args.limite,state.total)} de {state.total}</span>
        <button disabled={state.pagina===1} onClick={()=>go(state.pagina-1)}>Anterior</button>
        <b>{state.pagina} / {state.paginas}</b>
        <button disabled={state.pagina===state.paginas} onClick={()=>go(state.pagina+1)}>Siguiente</button>
      </nav></>}
  </>;
}
