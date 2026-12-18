import { useState } from "react";
import { useChats } from "../../context/ChatContext";

export default function NuevoContactoForm() {
  const { setChats } = useChats();
  const [nombre, setNombre] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim()) return;
    setChats(prev => [...prev, { id: Date.now(), nombre, avatar: `https://i.pravatar.cc/100?u=${nombre}`, ultimo: "Nuevo chat" }]);
    setNombre("");
  };

  return (
    <form onSubmit={handleSubmit} className="nuevo">
      <h3>➕ Agregar contacto</h3>
      <label htmlFor="nombre">Nombre del contacto</label>
      <input id="nombre" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Ej: Abuela" required />
      <button type="submit">Agregar</button>
    </form>
  );
}