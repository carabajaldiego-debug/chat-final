import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useChats } from "../context/ChatContext";

export default function ChatPage() {
  const { id } = useParams();
  const { chats, mensajes, enviarMensaje } = useChats();
  const [texto, setTexto] = useState("");
  const chat = chats.find(c => c.id === Number(id));
  if (!chat) return <main><p>Chat no encontrado.</p><Link to="/">← Volver</Link></main>;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!texto.trim()) return;
    enviarMensaje(chat.id, texto);
    setTexto("");
  };

  return (
    <main className="chat-page">
      <header className="chat-header">
       <Link to="/chats" aria-label="Volver">←</Link>
        <img src={chat.avatar} alt={chat.nombre} />
        <div className="chat-titulo">
          <h2>{chat.nombre}</h2>
          <span>en línea • última vez hoy</span>
        </div>
        <span className="iconos-header">📹 📞 ⋮</span>
      </header>

      <div className="dia">HOY</div>

      <div className="mensajes">
        {(mensajes[chat.id] || []).map(m => (
          <div key={m.id} className={m.mio ? "burbuja mio" : "burbuja otro"}>
            <p>{m.texto}</p>
            <span>{m.hora} {m.mio ? "✓✓" : ""}</span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="form-mensaje">
        <button type="button" className="emoji-btn" aria-label="Emoji">😊</button>
        <button type="button" className="emoji-btn" aria-label="Adjuntar">📎</button>
        <label htmlFor="mensaje" className="sr-only">Escribí tu mensaje</label>
        <input id="mensaje" value={texto} onChange={e => setTexto(e.target.value)} placeholder="Escribe un mensaje" />
        <button type="submit" aria-label="Enviar mensaje">➤</button>
      </form>
    </main>
  );
}