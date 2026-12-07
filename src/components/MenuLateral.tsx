import { Link, useLocation } from "react-router-dom";
import { Disc3, Home, User, Users } from "lucide-react";
import { obterUsuario } from "../services/sessaoService";
import { StarburstLogo } from "./StarburstLogo";

function MenuLateral() {
  const location = useLocation();
  const usuario = obterUsuario();

  const links = [
    { to: "/home", label: "Catálogo", icon: Home, visible: true },
    { to: "/musicas", label: "Músicas", icon: Disc3, visible: Boolean(usuario) },
    { to: "/usuarios", label: "Usuários", icon: Users, visible: usuario?.tipoUsuario === "Admin" },
    { to: "/perfil", label: "Meu Perfil", icon: User, visible: Boolean(usuario) },
  ];

  return (
    <aside className="w-full lg:w-64 shrink-0 bg-[#0A0A0A] border-b lg:border-b-0 lg:border-r border-white/10 flex lg:flex-col justify-between p-4 lg:p-6">
      <div className="flex lg:flex-col items-center lg:items-stretch gap-4 lg:gap-8 w-full">
        <Link to="/home" className="flex items-center gap-3 text-white hover:opacity-90 transition-opacity shrink-0">
          <StarburstLogo className="w-10 h-7 text-[#E80E14]" />
          <span className="font-display text-2xl tracking-wider">NOISE</span>
        </Link>

        <nav className="flex lg:flex-col gap-1.5 overflow-x-auto w-full">
          {links
            .filter((l) => l.visible)
            .map((item) => {
              const Icon = item.icon;
              const ativo = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                    ativo
                      ? "bg-[#E80E14] text-white"
                      : "text-neutral-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
        </nav>
      </div>

      <div className="hidden lg:block pt-6 border-t border-white/10">
        <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-500">
          NOISE · MusicBank
        </p>
        <p className="text-xs text-neutral-400 mt-1">Sound of the Streets</p>
      </div>
    </aside>
  );
}

export default MenuLateral;
