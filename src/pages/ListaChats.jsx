import { Link } from "react-router-dom";
import { useChat } from "../context/ChatContext";
import { useState } from "react";

export default function ListaChats() {
  const { chats, agregarChat } = useChat();
  const [busqueda, setBusqueda] = useState("");
  const [nuevoNombre, setNuevoNombre] = useState("");

  const filtrados = chats.filter(c => c.nombre.toLowerCase().includes(busqueda.toLowerCase()));

  const crear = (e) => {
    e.preventDefault();
    if (!nuevoNombre.trim()) return;
    agregarChat(nuevoNombre);
    setNuevoNombre("");
  };

  return (
    <main style={{ padding: 20, background: "#111b21", minHeight: "100vh", color: "white", maxWidth: 600, margin: "0 auto" }}>
      <h1>WhatsApp</h1>
      <p style={{ color: "#aebac1" }}>Elegí un chat para empezar</p>

      <label htmlFor="buscar" style={{ position: "absolute", left: "-9999px" }}>Buscar chat por nombre</label>
      <input id="buscar" value={busqueda} onChange={e => setBusqueda(e.target.value)} placeholder="🔍 Buscar chat..." style={{ width: "100%", padding: 12, borderRadius: 20, border: "none", marginBottom: 15, boxSizing: "border-box" }} />

      <form onSubmit={crear} style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <label htmlFor="nuevo" style={{ position: "absolute", left: "-9999px" }}>Nombre del nuevo contacto</label>
        <input id="nuevo" value={nuevoNombre} onChange={e => setNuevoNombre(e.target.value)} placeholder="Nuevo contacto..." style={{ flex: 1, padding: 12, borderRadius: 20, border: "none" }} />
        <button type="submit" aria-label="Crear nuevo contacto" style={{ background: "#00a884", color: "white", border: "none", padding: "10px 18px", borderRadius: 20, cursor: "pointer" }}>+ Crear</button>
      </form>

      {filtrados.length === 0 && <p style={{ color: "#aebac1" }}>No hay chats con ese nombre</p>}

      {filtrados.map(c => (
        <Link key={c.id} to={`/chat?id=${c.id}`} style={{ display: "flex", alignItems: "center", gap: 12, color: "white", padding: 12, borderBottom: "1px solid #333", textDecoration: "none" }}>
          <img src={c.avatar} alt={`Avatar de ${c.nombre}`} width="50" height="50" style={{ borderRadius: "50%", objectFit: "cover" }} />
          <div>
            <strong>{c.nombre}</strong><br/>
            <span style={{ color: "#aebac1" }}>{c.ultimo}</span>
          </div>
        </Link>
      ))}
    </main>
  );
}