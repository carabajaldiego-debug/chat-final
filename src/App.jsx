import { HashRouter, Routes, Route } from "react-router-dom";
import { ChatProvider } from "./context/ChatContext";
import Login from "./pages/Login";
import Home from "./pages/Home";

export default function App() {
  return (
    <ChatProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/chats" element={<Home />} />
          <Route path="/chats/:id" element={<Home />} />
          <Route path="*" element={<Login />} />
        </Routes>
      </HashRouter>
    </ChatProvider>
  );
}