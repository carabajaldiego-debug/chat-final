# WhatsApp Clone - TP Final Frontend

## Desafío elegido
App de mensajería similar a WhatsApp Web, con temática libre.

Elegí este desafío porque es una app que uso todos los días y me permitió 
practicar todo lo pedido en la consigna en un solo proyecto: estados, 
contextos, rutas, formularios y responsive.

## Funcionalidades
- **Lista de chats:** con avatar, último mensaje, hora, ticks y badge de no leídos.
- **Chat individual:** abrir un chat sin cambiar de página, en PC se ve la lista 
    + el chat al lado, como en WhatsApp Web original.
- **Enviar mensajes:** con formulario, al enviar aparece tu mensaje en verde 
  y a los 1.5 seg responde automáticamente el contacto.
- **Buscador + filtros:** buscar por nombre con `useSearchParams` para que 
  el filtro quede en la URL (`/chats?q=Maria&filtro=todos`). Filtros: Todos / No leídos / Favoritos.
- **Persistencia:** los chats y mensajes se guardan en `localStorage`, no se 
  borran al recargar la página.
- **Login simulado:** pantalla de inicio con "Iniciar sesión con Google" que 
  lleva a la lista de chats.

## Rutas
- `/` - Pantalla de bienvenida / Login
- `/chats` - Lista de chats + conversación abierta
- `/chats?q=...&filtro=...` - Lista filtrada por búsqueda en la URL
- `/chats/:id` - Chat individual en versión mobile

## Librerías usadas
- **React + Vite:** base del proyecto.
- **react-router-dom:** para el enrutamiento, `useParams` y `useSearchParams`.
- **CSS puro:** sin librerías de estilos, para controlar el responsive manual 
  de 320px a 2000px.

## Estados y Contextos
- **Estados con `useState`:** mensaje que se escribe, buscador, filtro activo, 
  chat seleccionado, lista de chats.
- **Contexto `ChatContext`:** guarda todos los chats, el usuario actual y la 
  función `sendMessage`, así cualquier componente puede usarlo sin pasar props.
- **Persistencia:** `useEffect` + `localStorage` para guardar los chats.

## Responsive 320px a 2000px
- **320px - 700px (celu):** se muestra solo la lista o solo el chat. Al tocar 
  un chat se abre solo el chat, con botón de volver.
- **701px - 2000px (tablet / PC):** se muestran las 2 columnas juntas: lista 
  a la izquierda (380px) y conversación a la derecha, igual que WhatsApp Web.
- **Barra lateral de iconos:** visible solo en PC, se oculta en celu para 
  ganar espacio.

## Accesibilidad
- Tema oscuro con alto contraste: fondo `#0B141A` + texto `#E9EDEF`.
- Todos los botones tienen `aria-label` (enviar, buscar, volver, nuevo chat).
- Inputs con `label` y `placeholder` descriptivo.
- Navegación con teclado: se puede usar Tab + Enter para enviar.
- Tamaños de fuente mínimo 13px y botones de mínimo 36px para tocar en celu.

## Dificultades presentadas y cómo las resolví
1. **Que no se borre al recargar:** al principio al recargar se perdían los 
   mensajes. Lo resolví con `localStorage` + `Contexto`, guardando los chats 
   en cada cambio con `useEffect`.
2. **Que el buscador use la URL:** no sabía cómo hacer que el filtro quede 
   en la URL. Lo resolví con `useSearchParams` de react-router-dom.
3. **Responsive en celu no mostraba el chat:** tenía un `@media` que hacía 
   `display: none` al chat y nunca se podía abrir. Lo resolví con una clase 
   `mostrando-chat` en el layout que muestra la lista O el chat según si hay 
   un chat seleccionado.
4. **Que la lista y el chat se vean a la vez en PC pero no en celu:** lo resolví 
   con Flexbox + media queries, con ancho fijo para la lista y `flex: 1` para el chat.

## Cómo correr
```bash
npm install
npm run dev