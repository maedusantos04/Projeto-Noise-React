import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, Disc3, LogOut, User, Users } from "lucide-react";
import { encerrarSessao, obterUsuario } from "../services/sessaoService";
import type { Usuario } from "../types/usuario";

interface MenuUsuarioProps {
  variant?: "hero" | "dark";
}

function MenuUsuario({ variant = "dark" }: MenuUsuarioProps) {
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);
  const [usuario, setUsuario] = useState<Usuario | null>(() => obterUsuario());
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function atualizarUsuario() {
      setUsuario(obterUsuario());
    }

    function aoClicarFora(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuAberto(false);
      }
    }

    window.addEventListener("usuarioAtualizado", atualizarUsuario);
    document.addEventListener("mousedown", aoClicarFora);

    return () => {
      window.removeEventListener("usuarioAtualizado", atualizarUsuario);
      document.removeEventListener("mousedown", aoClicarFora);
    };
  }, []);

  function gerenciarLogout() {
    encerrarSessao();
    setMenuAberto(false);
    navigate("/login", { replace: true });
  }

  if (!usuario) {
    return (
      <Link
        to="/login"
        className={`inline-flex items-center gap-2 h-9 px-4 sm:px-5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap ${
          variant === "hero"
            ? "bg-black/35 hover:bg-black/70 border border-white/45 text-white backdrop-blur-sm"
            : "bg-[#E80E14] hover:bg-[#ff1d23] text-white"
        }`}
      >
        Entrar
      </Link>
    );
  }

  const inicial = usuario.nome?.trim().charAt(0).toUpperCase() || "N";

  return (
    <div ref={containerRef} className="relative z-40">
      <button
        type="button"
        onClick={() => setMenuAberto((prev) => !prev)}
        className={`inline-flex items-center gap-2.5 h-9 pl-1.5 pr-3 rounded-full text-xs font-bold transition-colors cursor-pointer ${
          variant === "hero"
            ? "bg-black/35 hover:bg-black/65 border border-white/40 text-white backdrop-blur-sm"
            : "bg-[#161616] hover:bg-[#222222] border border-white/15 text-white"
        }`}
      >
        <span className="w-6 h-6 rounded-full bg-[#E80E14] text-white flex items-center justify-center text-xs font-black">
          {inicial}
        </span>
        <span className="hidden sm:inline max-w-[120px] truncate">Olá, {usuario.nome.split(" ")[0]}!</span>
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${menuAberto ? "rotate-180" : ""}`} />
      </button>

      {menuAberto && (
        <div className="absolute right-0 mt-2 w-52 rounded-xl bg-[#121212] border border-white/15 shadow-2xl py-1.5 overflow-hidden">
          <div className="px-3.5 py-2 border-b border-white/10">
            <p className="text-xs font-bold text-white truncate">{usuario.nome}</p>
            <p className="text-[11px] text-neutral-400 truncate">{usuario.email}</p>
            <span className="inline-block mt-1 px-2 py-0.5 rounded bg-[#E80E14]/20 text-[#ff4d52] text-[10px] font-bold uppercase tracking-wider">
              {usuario.tipoUsuario}
            </span>
          </div>

          <Link
            to="/perfil"
            onClick={() => setMenuAberto(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium text-neutral-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <User className="w-4 h-4 text-[#E80E14]" />
            <span>Meu Perfil</span>
          </Link>

          <Link
            to="/musicas"
            onClick={() => setMenuAberto(false)}
            className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium text-neutral-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Disc3 className="w-4 h-4 text-[#E80E14]" />
            <span>Gerenciar Músicas</span>
          </Link>

          {usuario.tipoUsuario === "Admin" && (
            <Link
              to="/usuarios"
              onClick={() => setMenuAberto(false)}
              className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-medium text-neutral-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              <Users className="w-4 h-4 text-[#E80E14]" />
              <span>Usuários</span>
            </Link>
          )}

          <button
            type="button"
            onClick={gerenciarLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors border-t border-white/10 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sair</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default MenuUsuario;
