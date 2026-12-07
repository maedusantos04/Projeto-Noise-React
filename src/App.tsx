import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Album from "./pages/Album/Album";
import Detalhes from "./pages/Detalhes/Detalhes";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Musicas from "./pages/Musicas/Musicas";
import NaoEncontrada from "./pages/NaoEncontrada/NaoEncontrada";
import Perfil from "./pages/Perfil/Perfil";
import Usuarios from "./pages/Usuarios/Usuarios";
import RotaProtegida from "./routes/RotaProtegida";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/detalhes/:id" element={<Detalhes />} />
        <Route path="/album/:id" element={<Album />} />

        {/* Rotas que exigem login (JWT válido) */}
        <Route element={<RotaProtegida />}>
          <Route path="/musicas" element={<Musicas />} />
          <Route path="/perfil" element={<Perfil />} />
        </Route>

        {/* Rotas exclusivas para administradores */}
        <Route element={<RotaProtegida perfilPermitido="Admin" />}>
          <Route path="/usuarios" element={<Usuarios />} />
        </Route>

        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
