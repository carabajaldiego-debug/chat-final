import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useChats } from "../context/ChatContext";

const EMOJIS = ["😂","❤️","🔥","😍","👍","😱","🧉","⚽","💪","🎉","👻","✒️","😎","🙏","💻","😭"];

const LogoWA = ({ size = 30 }) => (
  <svg viewBox="0 0 32 32" width={size} height={size}><circle cx="16" cy="16" r="16" fill="#25D366"/><path fill="#fff" d="M16 5c-6.1 0-11 4.9-11 11 0 1.9.5 3.8 1.5 5.4L5 27l5.8-1.5A11 11 0 0 0 16 27c6.1 0 11-4.9 11-11S22.1 5 16 5zm0 20c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.4.9.9-3.3-.2-.4A9 9 0 1 1 16 25zm5-6.8c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.5.1a7.4 7.4 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.9.8 2.6.9 3.6.7.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.2-.2-.5-.3z"/></svg>
);

export default function Home() {
  const { chats, mensajes, enviarMensaje } = useChats();
  const [searchParams, setSearchParams] = useSearchParams();
  const [seleccionadoId, setSeleccionadoId] = useState(chats[0]?.id);
  const [texto, setTexto] = useState("");
  const [mostrarEmojis, setMostrarEmojis] = useState(false);
  const q = searchParams.get("q") || "";
  const filtro = searchParams.get("filtro") || "todos";

  const actualizar = (nq, nf) => setSearchParams({ q: nq, filtro: nf });

  let filtrados = chats.filter(c => c.nombre.toLowerCase().includes(q.toLowerCase()));
  if (filtro === "noleidos") filtrados = filtrados.filter(c => c.noLeidos > 0);
  if (filtro === "favoritos") filtrados = filtrados.filter(c => c.favorito);

  const chat = chats.find(c => c.id === seleccionadoId) || chats[0];

  const enviar = (e) => {
    e.preventDefault();
    if (!texto.trim() || !chat) return;
    enviarMensaje(chat.id, texto);
    setTexto("");
    setMostrarEmojis(false);
  };

  return (
    <div className={`layout-wa ${chat && seleccionadoId ? 'mostrando-chat' : ''}`}>
      <nav className="sidebar-wa" aria-label="Navegación">
        <span className="logo-wa"><LogoWA size={32} /></span>
        <span className="nav-activo-wa"><LogoWA size={26} /><i className="dot-wa">4</i></span>
        <span>📞</span>
        <span>⭕</span>
        <span>👥</span>
        <span className="sidebar-bottom-wa">⚙️</span>
        <img src="https://api.dicebear.com/9.x/adventurer/svg?seed=Yo&backgroundColor=ffdfbf" alt="Tu perfil" />
      </nav>

      <aside className="lista-wa">
        <header className="header-wa">
          <span className="logo-wa">
            <svg viewBox="0 0 32 32" width="30" height="30"><circle cx="16" cy="16" r="16" fill="#25D366"/><path fill="#fff" d="M16 5c-6.1 0-11 4.9-11 11 0 1.9.5 3.8 1.5 5.4L5 27l5.8-1.5A11 11 0 0 0 16 27c6.1 0 11-4.9 11-11S22.1 5 16 5zm0 20c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.4.9.9-3.3-.2-.4A9 9 0 1 1 16 25zm5-6.8c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.5.1a7.4 7.4 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.9.8 2.6.9 3.6.7.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.2-.2-.5-.3z"/></svg>
          </span>
          <h1>WhatsApp</h1>
          <span className="btn-nuevo-wa">＋ Nuevo</span>
        </header>
        <form onSubmit={(e) => e.preventDefault()} className="buscador-wa">
          <span>🔍</span>
          <input value={q} onChange={(e) => actualizar(e.target.value, filtro)} placeholder="Buscar un chat o iniciar uno nuevo 🔍" aria-label="Buscar chat" />
        </form>
        <div className="filtros-wa">
          <button className={filtro === "todos" ? "filtro-wa activo-wa" : "filtro-wa"} onClick={() => actualizar(q, "todos")}>Todos</button>
          <button className={filtro === "noleidos" ? "filtro-wa activo-wa" : "filtro-wa"} onClick={() => actualizar(q, "noleidos")}>No leídos 🔴</button>
          <button className={filtro === "favoritos" ? "filtro-wa activo-wa" : "filtro-wa"} onClick={() => actualizar(q, "favoritos")}>Favoritos ⭐</button>
        </div>
        <ul className="lista-chats-wa">
          {filtrados.length === 0 && <li className="vacio-wa">No hay chats acá... todavía 👻</li>}
          {filtrados.map((c) => (
            <li key={c.id} className={c.id === chat?.id ? "seleccionado-wa" : ""}>
              <button onClick={() => setSeleccionadoId(c.id)} className="item-wa">
                <img src={c.avatar} alt={c.nombre} />
                <div className="info-wa">
                  <div className="fila-wa"><strong>{c.nombre}</strong><span className="tag-wa">{c.tag}</span></div>
                  <div className="fila-wa"><span className="ultimo-wa">{c.ultimo}</span>{c.noLeidos > 0 && <span className="badge-wa">{c.noLeidos}</span>}</div>
                </div>
              </button>
            </li>
          ))}
        </ul>
        <div className="firma-lista-wa">Clon de WhatsApp Web — UTN ✒️</div>
      </aside>

      {chat && (
        <main className="chat-wa">
          <header className="chat-header-wa">
            <button onClick={() => setSeleccionadoId(null)} aria-label="Volver" className="btn-volver-wa">←</button>
            <img src={chat.avatar} alt={chat.nombre} />
            <div className="chat-titulo-wa"><h2>{chat.nombre} <span className="tag-wa">{chat.tag}</span></h2><span>🟢 en línea — responde rápido</span></div>
            <span>🔍 ⋮</span>
          </header>
          <div className="dia-wa">Hoy 📅</div>
          <div className="mensajes-wa">
            {(mensajes[chat.id] || []).map(m => (
              <div key={m.id} className={m.mio ? "burbuja-wa mio-wa" : "burbuja-wa otro-wa"}>
                <p>{m.texto}</p><span>{m.hora} {m.mio ? "✓✓" : ""}</span>
              </div>
            ))}
          </div>
          <form onSubmit={enviar} className="form-wa">
            <div style={{ position: 'relative' }}>
              <button type="button" onClick={() => setMostrarEmojis(!mostrarEmojis)} aria-label="Abrir emojis" className="btn-emoji">😊</button>
              {mostrarEmojis && (
                <div className="picker-emojis">
                  {EMOJIS.map(e => (
                    <button key={e} type="button" onClick={() => { setTexto(texto + e); setMostrarEmojis(false); }}>{e}</button>
                  ))}
                </div>
              )}
            </div>
            <span className="btn-emoji">📎</span>
            <input value={texto} onChange={e => setTexto(e.target.value)} placeholder="Escribe un mensaje 💬" aria-label="Escribí un mensaje" />
            <button type="submit" aria-label="Enviar mensaje">➤</button>
          </form>
        </main>
      )}
    </div>
  );
}