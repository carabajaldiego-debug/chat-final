import { createContext, useContext, useState, useEffect } from "react";
const ChatContext = createContext();
export const useChats = () => useContext(ChatContext);

const INICIALES = [
  { id: 1, nombre: "Mamá ❤️", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Mama&backgroundColor=b6e3f4", ultimo: "Cuidate, te amo ❤️", noLeidos: 1, favorito: false, tag: "FAMILIA" },
  { id: 2, nombre: "Mejor Amigo 🔥", avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Pela&backgroundColor=c0aede", ultimo: "tengo que ver 👀", noLeidos: 0, favorito: true, tag: "PARCHE" },
  { id: 3, nombre: "Grupo TP 📚", avatar: "https://api.dicebear.com/9.x/shapes/svg?seed=TP&backgroundColor=ffd5dc", ultimo: "¿Entregamos hoy? 😱", noLeidos: 2, favorito: false, tag: "UTN" },
  { id: 4, nombre: "Profe Frontend 👨‍🏫", avatar: "https://api.dicebear.com/9.x/bottts/svg?seed=Profe&backgroundColor=d1f4d9", ultimo: "gol ⚽", noLeidos: 0, favorito: false, tag: "UTN" },
];

const MENSAJES_INICIALES = {
  1: [
    { id: 1, texto: "Hijo, ¿comiste? 🍲", mio: false, hora: "12:00" },
    { id: 2, texto: "Te dejé milanesa en la heladera ❤️", mio: false, hora: "12:01" },
  ],
  2: [
    { id: 1, texto: "¿Jugamos? 🎮", mio: false, hora: "12:05" },
    { id: 2, texto: "Dale, en 10 me conecto 🔥", mio: false, hora: "12:06" },
  ],
  3: [
    { id: 1, texto: "¿Entregamos hoy? 😱", mio: false, hora: "11:30" },
    { id: 2, texto: "Yo ya terminé mi parte 💪💻", mio: false, hora: "11:31" },
  ],
  4: [
    { id: 1, texto: "Muy buen trabajo! 👏", mio: false, hora: "10:15" },
    { id: 2, texto: "Se nota que le metiste onda 🔥⭐", mio: false, hora: "10:16" },
  ],
};

const RESPUESTAS = {
  1: ["Dale hijo, comé algo calentito ❤️🍲", "¿Y cuándo venís a tomar mate? 🧉", "Cuidate, te amo ❤️"],
  2: ["Jajaja dale, de una 🔥😂", "¿Traés los mates? 🧉", "Sos un cabrón 😂"],
  3: ["Yo lo subo a GitHub 💻", "¿Alguien hizo el README? 📄", "Profe va a estar contento 🎉"],
  4: ["Excelente, sigan así 👏", "Eso es un 10 ⭐", "Muy original, me gustó 🔥"],
};

function leerStorage(clave, fallback) {
  try { const g = localStorage.getItem(clave); return g ? JSON.parse(g) : fallback; }
  catch { return fallback; }
}

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(() => leerStorage("chats", INICIALES));
  const [mensajes, setMensajes] = useState(() => leerStorage("mensajes", MENSAJES_INICIALES));

  useEffect(() => { localStorage.setItem("chats", JSON.stringify(chats)) }, [chats]);
  useEffect(() => { localStorage.setItem("mensajes", JSON.stringify(mensajes)) }, [mensajes]);

  const enviarMensaje = (chatId, texto) => {
    const hora = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const nuevo = { id: Date.now(), texto, mio: true, hora };
    setMensajes(prev => ({ ...prev, [chatId]: [...(prev[chatId] || []), nuevo] }));
    setChats(prev => prev.map(c => c.id === chatId ? { ...c, ultimo: texto, noLeidos: 0 } : c));

    setTimeout(() => {
      const opciones = RESPUESTAS[chatId] || ["Dale, te leo 👀"];
      const textoResp = opciones[Math.floor(Math.random() * opciones.length)];
      const horaResp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const resp = { id: Date.now() + 1, texto: textoResp, mio: false, hora: horaResp };
      setMensajes(prev => ({ ...prev, [chatId]: [...(prev[chatId] || []), resp] }));
      setChats(prev => prev.map(c => c.id === chatId ? { ...c, ultimo: textoResp } : c));
    }, 1200);
  };

  return <ChatContext.Provider value={{ chats, setChats, mensajes, enviarMensaje }}>{children}</ChatContext.Provider>;
}