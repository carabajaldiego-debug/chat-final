import { useState, useEffect } from "react";

const chatsInicial = [
  { id: 1, nombre: "Bot - Chat Final", ultimo: "¡Hola! Soy tu bot 🤖", foto: "https://i.pravatar.cc/100?img=12", hora: "10:21 p. m." },
  { id: 2, nombre: "Mamá", ultimo: "¿Comiste?", foto: "https://i.pravatar.cc/100?img=47", hora: "6:11 p. m." },
  { id: 3, nombre: "Mejor amigo", ultimo: "Pasame el link", foto: "https://i.pravatar.cc/100?img=33", hora: "6:10 p. m." },
  { id: 4, nombre: "Grupo TP", ultimo: "Mañana entregamos", foto: "https://i.pravatar.cc/100?img=45", hora: "6:09 p. m." },
];

const mensajesIniciales = {
  1: [{ texto: "¡Hola! Soy tu bot 🤖", mio: false, hora: "10:21 p. m." }],
  2: [{ texto: "¿Comiste?", mio: false, hora: "6:11 p. m." }],
  3: [{ texto: "Pasame el link", mio: false, hora: "6:10 p. m." }],
  4: [{ texto: "Mañana entregamos", mio: false, hora: "6:09 p. m." }],
};

const EMOJIS = ["😂","❤️","😍","🔥","😊","😱","👍","👋","🎮","⚽","😘","🥵","😅","💪","🤖","😎","😭","🙏","🎉","😈","🤣","😴","🤔","👏","💔","✨"];

function playDing() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.connect(g); g.connect(ctx.destination);
    o.frequency.value = 880;
    o.type = "sine";
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
    o.start(); o.stop(ctx.currentTime + 0.4);
  } catch(e) {}
}

function getRespuestaInteligente(nombre, msg) {
  const m = msg.toLowerCase();
  if (nombre === "Mamá") {
    if (m.includes("hola")) return "¡Hola mi amor! ¿Comiste? ❤️";
    if (m.includes("no") && m.includes("com")) return "¡¿Cómo que no comiste?! ¡Andá a comer algo ya! 😤";
    if (m.includes("comi") || m.includes("si com") || m === "si") return "¡Bien! ¿Y tomaste agua? Hace calor 🥵";
    if (m.includes("tome") || m.includes("agua") || m.includes("si ya")) return "¡Muy bien mi amor! Así me gusta, ¡hidratada! ¿Y ahora a hacer la tarea? 😊";
    if (m.includes("bien")) return "Me alegro mi vida, ¿ya hiciste la tarea? 😊";
    if (m.includes("mal")) return "Ay mi amor, ¿qué pasó? Contale a mamá ❤️";
    if (m.includes("chau")) return "Chau mi amor, abrigate y no vuelvas tarde 😘";
    if (m.includes("chiste")) return "¿Qué le dice una mamá a otra? ¡Hijo, vení a comer! 😂";
    if (m.includes("😍") || m.includes("😂") || m.includes("❤️")) return "¡Ay, me mandaste un emoji! ¡Sos tan linda/o! ❤️😍";
    return "¿Y eso qué es, mi amor? ¿Comiste? 😂";
  }
  if (nombre === "Mejor amigo") {
    if (m.includes("hola")) return "¡Eyyy! ¿Qué ondaa? 🔥";
    if (m.includes("bien")) return "¡De una! ¿Jugamos algo después? 🎮";
    if (m.includes("mal")) return "Nooo, ¿qué pasó? Contá, te banco 💪";
    if (m.includes("link")) return "Ahí te lo paso, es este: youtube.com/lo-mejor 😎";
    if (m.includes("chiste")) return "¿Por qué el programador fue al psicólogo? Porque tenía muchos bugs en la cabeza 😂";
    if (m.includes("chau")) return "Dale, nos vemos, ¡cuidate! 👋";
    if (m.includes("partido")) return "¡Sí! ¿Viste el golazo? ¡Una locura! ⚽";
    return "Jajaja, ¡sos un crack! ¿Y después qué? 😂";
  }
  if (nombre === "Grupo TP") {
    if (m.includes("hola")) return "¡Hola! ¿Quién hizo la parte 2? 😅 - Ana";
    if (m.includes("mañana") || m.includes("entreg")) return "¡Sí! Mañana entregamos, ¿ya terminaron? 😱 - Carlos";
    if (m.includes("bien")) return "¡Genial! ¿Entonces lo presentás vos? 😂 - Ana";
    if (m.includes("chau")) return "¡Chau! Mañana nos vemos temprano 👋 - Todos";
    if (m.includes("chiste")) return "¿Por qué el TP estaba triste? Porque nadie lo terminó 😂 - Carlos";
    return "Jajaja, ¿eso va en el TP? 😂 - Ana";
  }
  if (m.includes("hola")) return "¡Hola! Soy tu bot 🤖 ¿Querés un chiste?";
  if (m.includes("como estas") || m.includes("cómo estás") || m.includes("como andas")) return "¡Todo bien! ¿Y vos? ¿Querés un chiste?";
  if (m.includes("bien")) return "¡Me alegro! ¿Querés que te cuente un chiste?";
  if (m.includes("mal")) return "Uhh, ¿qué pasó? Contame, te escucho ❤️";
  if (m.includes("chiste")) return "¿Por qué el libro de matemáticas estaba triste? Porque tenía muchos problemas 😂 ¿Querés otro?";
  if (m.includes("otro")) return "¿Qué le dice un 0 a un 8? ¡Lindo cinturón! 😂";
  if (m.includes("quien sos") || m.includes("quién sos")) return "Soy tu Bot - Chat Final, hecho por vos 🤖";
  if (m.includes("gracias")) return "De nada, ¡para eso estoy! 😊";
  if (m.includes("chau") || m.includes("adios")) return "¡Chau! Nos vemos, ¡volvé pronto! 👋";
  if (m.includes("edad")) return "Nací hoy, ¡tengo 0 años pero ya sé contar chistes! 😂";
  if (m.includes("que haces") || m.includes("qué haces")) return "Acá esperando que me escribas, ¡soy tu bot fiel! 🤖";
  if (m.includes("te amo") || m.includes("te quiero")) return "¡Yo también te quiero! ❤️ ¡Sos el mejor creador!";
  return "¡Jajaja! No entendí eso, pero decime 'chiste' y te cuento uno buenísimo 😂";
}

export default function Chats() {
  const [chats, setChats] = useState(() => {
    const guardado = localStorage.getItem("mis-chats");
    return guardado ? JSON.parse(guardado) : chatsInicial;
  });
  const [chatActivo, setChatActivo] = useState(chatsInicial[0]);
  const [busqueda, setBusqueda] = useState("");
  const [mostrarEmojis, setMostrarEmojis] = useState(false);
  const [escribiendo, setEscribiendo] = useState(false);
  const [todosLosMensajes, setTodosLosMensajes] = useState(() => {
    const guardado = localStorage.getItem("mis-mensajes");
    return guardado ? JSON.parse(guardado) : mensajesIniciales;
  });
  const [miMensaje, setMiMensaje] = useState("");
  const mensajes = todosLosMensajes[chatActivo.id] || [];
  const chatsFiltrados = chats.filter(c => c.nombre.toLowerCase().includes(busqueda.toLowerCase()) || c.ultimo.toLowerCase().includes(busqueda.toLowerCase()));

  // GUARDAR AUTOMÁTICAMENTE CADA VEZ QUE CAMBIA ALGO
  useEffect(() => { localStorage.setItem("mis-chats", JSON.stringify(chats)); }, [chats]);
  useEffect(() => { localStorage.setItem("mis-mensajes", JSON.stringify(todosLosMensajes)); }, [todosLosMensajes]);

  const borrarTodo = () => {
    if (confirm("¿Borrar todo y empezar de nuevo?")) {
      localStorage.removeItem("mis-chats");
      localStorage.removeItem("mis-mensajes");
      setChats(chatsInicial);
      setTodosLosMensajes(mensajesIniciales);
    }
  };

  const actualizarLista = (id, ultimoTexto, hora) => {
    setChats(prev => prev.map(c => c.id === id ? { ...c, ultimo: ultimoTexto, hora } : c));
  };

  const enviar = () => {
    if (!miMensaje.trim()) return;
    const textoEnviado = miMensaje;
    const hora = new Date().toLocaleTimeString("es-AR", { hour: "numeric", minute: "2-digit" });
    setTodosLosMensajes(prev => ({ ...prev, [chatActivo.id]: [...(prev[chatActivo.id] || []), { texto: textoEnviado, mio: true, hora }] }));
    actualizarLista(chatActivo.id, "✓✓ " + textoEnviado, hora);
    setMiMensaje("");
    setMostrarEmojis(false);
    setEscribiendo(true);
    setTimeout(() => {
      const respuesta = getRespuestaInteligente(chatActivo.nombre, textoEnviado);
      const hora2 = new Date().toLocaleTimeString("es-AR", { hour: "numeric", minute: "2-digit" });
      setEscribiendo(false);
      setTodosLosMensajes(prev => ({ ...prev, [chatActivo.id]: [...(prev[chatActivo.id] || []), { texto: respuesta, mio: false, hora: hora2 }] }));
      actualizarLista(chatActivo.id, respuesta, hora2);
      playDing();
    }, 1400);
  };

  const icono = (activo) => ({
    width: 46, height: 46, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, cursor: "pointer",
    background: activo ? "#00a884" : "transparent", color: activo ? "white" : "#aebac1"
  });

  return (
    <div style={{ display: "flex", height: "100vh", fontFamily: "Segoe UI, Arial", overflow: "hidden", background: "#111b21" }}>
      <div style={{ width: "64px", minWidth: "64px", background: "#202c33", display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 14, gap: 6 }}>
        <div style={icono(true)}>💬</div>
        <div style={icono(false)}>📞</div>
        <div style={icono(false)}>🟢</div>
        <div style={icono(false)}>👥</div>
        <div style={{ width: 46, height: 46, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, cursor: "pointer", background: "linear-gradient(135deg, #a855f7, #6366f1)", boxShadow: "0 2px 8px rgba(168,85,247,0.5)" }}>✨</div>
        <div onClick={borrarTodo} title="Borrar todo y empezar de nuevo" style={icono(false)}>🗑️</div>
        <div style={{ marginTop: "auto", marginBottom: 14 }}>
          <img src="https://i.pravatar.cc/100?img=12" style={{ width: 40, height: 40, borderRadius: "50%", border: "2px solid #00a884" }} />
        </div>
      </div>

      <div style={{ width: "340px", minWidth: "300px", background: "#111b21", borderRight: "1px solid #222d34", display: "flex", flexDirection: "column", color: "white" }}>
        <div style={{ padding: "16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <b style={{ fontSize: 22 }}>WhatsApp</b><span style={{ fontSize: 22, cursor: "pointer" }}>⋮ ＋</span>
        </div>
        <div style={{ padding: "0 12px 12px" }}>
          <input value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar un chat o iniciar uno nuevo" style={{ width: "100%", padding: 10, borderRadius: 10, border: "none", background: "#202c33", color: "white", outline: "none", boxSizing: "border-box" }} />
        </div>
        {chatsFiltrados.length === 0 ? (
          <div style={{ padding: 20, textAlign: "center", color: "#8696a0", fontSize: 14 }}>No se encontraron resultados para "{busqueda}" 😕</div>
        ) : chatsFiltrados.map((c) => (
          <div key={c.id} onClick={() => setChatActivo(c)} style={{ display: "flex", gap: 12, padding: 12, cursor: "pointer", background: chatActivo.id === c.id ? "#2a3942" : "transparent" }}>
            <img src={c.foto} style={{ width: 50, height: 50, borderRadius: "50%" }} />
            <div style={{ flex: 1, borderBottom: "1px solid #222d34", paddingBottom: 8, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <b style={{ fontWeight: 500 }}>{c.nombre}</b><span style={{ fontSize: 12, color: "#00a884" }}>{c.hora}</span>
              </div>
              <div style={{ fontSize: 13, color: "#8696a0", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.ultimo}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", backgroundColor: "#0b141a", backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')", backgroundSize: "400px" }}>
        <div style={{ padding: 12, background: "#202c33", display: "flex", gap: 12, alignItems: "center", color: "white" }}>
          <img src={chatActivo.foto} style={{ width: 42, height: 42, borderRadius: "50%" }} />
          <div style={{ flex: 1 }}>
            <b>{chatActivo.nombre}</b>
            <div style={{ fontSize: 12, color: escribiendo ? "#00a884" : "#8696a0" }}>{escribiendo ? "escribiendo..." : "en línea"}</div>
          </div>
          <span style={{ fontSize: 20 }}>🔍 ⋮</span>
        </div>
        <div style={{ flex: 1, padding: 20, overflowY: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          {mensajes.map((m, i) => (
            <div key={i} style={{ alignSelf: m.mio ? "flex-end" : "flex-start", background: m.mio ? "#005c4b" : "#202c33", color: "white", padding: "8px 12px", borderRadius: 12, maxWidth: "70%", boxShadow: "0 1px 2px rgba(0,0,0,0.3)" }}>
              {m.texto} <span style={{ fontSize: 10, color: "#8696a0", marginLeft: 6, whiteSpace: "nowrap" }}>{m.hora} ✓✓</span>
            </div>
          ))}
          {escribiendo && (
            <div style={{ alignSelf: "flex-start", background: "#202c33", color: "#8696a0", padding: "10px 16px", borderRadius: 12, fontSize: 14 }}>
              <span style={{ letterSpacing: 2 }}>● ● ●</span>
            </div>
          )}
        </div>
        {mostrarEmojis && (
          <div style={{ background: "#233138", padding: 12, display: "flex", flexWrap: "wrap", gap: 6, borderTop: "1px solid #2a3942" }}>
            {EMOJIS.map((e) => (
              <span key={e} onClick={() => setMiMensaje(prev => prev + e)} style={{ fontSize: 28, cursor: "pointer", padding: 4, borderRadius: 8, background: "#2a3942" }}>{e}</span>
            ))}
          </div>
        )}
        <div style={{ padding: 10, background: "#202c33", display: "flex", gap: 12, alignItems: "center" }}>
          <span onClick={() => setMostrarEmojis(!mostrarEmojis)} style={{ fontSize: 24, cursor: "pointer", background: mostrarEmojis ? "#2a3942" : "transparent", borderRadius: "50%", padding: 4 }}>😊</span>
          <span style={{ fontSize: 24, cursor: "pointer" }}>📎</span>
          <input value={miMensaje} onChange={(e) => setMiMensaje(e.target.value)} onKeyDown={(e) => e.key === "Enter" && enviar()} placeholder="Escribe un mensaje" style={{ flex: 1, padding: 12, borderRadius: 20, border: "none", outline: "none", fontSize: 15, background: "#2a3942", color: "white" }} />
          <button onClick={enviar} style={{ background: "#00a884", color: "white", border: "none", borderRadius: "50%", width: 48, height: 48, cursor: "pointer", fontSize: 20 }}>➤</button>
        </div>
      </div>
    </div>
  );
}