import { Link } from "react-router-dom";

const LogoWA = ({ size = 30 }) => (
  <svg viewBox="0 0 32 32" width={size} height={size}><circle cx="16" cy="16" r="16" fill="#25D366"/><path fill="#fff" d="M16 5c-6.1 0-11 4.9-11 11 0 1.9.5 3.8 1.5 5.4L5 27l5.8-1.5A11 11 0 0 0 16 27c6.1 0 11-4.9 11-11S22.1 5 16 5zm0 20c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.4.9.9-3.3-.2-.4A9 9 0 1 1 16 25zm5-6.8c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.5.1a7.4 7.4 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.9.8 2.6.9 3.6.7.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.2-.2-.5-.3z"/></svg>
);

export default function Login() {
  return (
    <main className="login-page-wa">
      <div className="login-top-wa">
        <LogoWA size={30} />
        <h1>WhatsApp</h1>
        <span className="edicion">Edición Tinta Cabrón ✒️</span>
      </div>
      <div className="login-card-wa">
        <div className="login-icon-wa"><LogoWA size={56} /></div>
        <h2>¡Bienvenido! 👋</h2>
        <p>Conectate con tus amigos y familiares de una manera simple y rápida. 💚</p>
        <Link to="/chats" className="btn-google-wa">
          <span className="g-wa">G</span> Iniciar sesión con Google
        </Link>
        <p className="proyecto-wa">Clon de WhatsApp Web 📱 — Proyecto académico</p>
        <p className="utn-wa"><strong>Universidad Tecnológica Nacional (UTN)</strong></p>
        <p className="fines-wa">Aplicación desarrollada para fines educativos · Lanús Este 📍</p>
        <p className="firma-wa">Por Diesño Tinta Cabrón ✒️</p>
      </div>
    </main>
  );
}