import { Link } from "react-router-dom";
import { Disc3, Search, X } from "lucide-react";
import dobermanCutout from "../assets/doberman_cutout.png";
import { obterUsuario } from "../services/sessaoService";
import MenuUsuario from "./MenuUsuario";
import { StarburstLogo } from "./StarburstLogo";

interface BannerHeroNoiseProps {
  busca: string;
  onBuscaChange: (valor: string) => void;
  onLogoClick?: () => void;
}

function BannerHeroNoise({ busca, onBuscaChange, onLogoClick }: BannerHeroNoiseProps) {
  const usuario = obterUsuario();

  return (
    <section
      aria-label="Banner principal NOISE"
      className="relative overflow-hidden select-none w-full"
      style={{
        background:
          "radial-gradient(circle at 82% 18%, #FF151C 0%, #E00B11 45%, #A10306 82%, #7D0002 100%)",
      }}
    >
      {/* Barra superior integrada exatamente sobre o banner vermelho */}
      <header className="relative z-30 flex items-center justify-between gap-3 px-5 sm:px-9 pt-4 sm:pt-5 pb-2">
        {/* Esquerda: Logo Starburst branca */}
        <Link
          to="/home"
          onClick={onLogoClick}
          aria-label="NOISE Início"
          className="text-white hover:opacity-80 transition-opacity shrink-0 flex items-center"
        >
          <StarburstLogo className="w-12 h-8 sm:w-15 sm:h-9 text-white" />
        </Link>

        {/* Centro: Barra de pesquisa em pílula translúcida */}
        <div className="flex-1 max-w-[360px] mx-auto">
          <div className="relative flex items-center">
            <Search
              className="w-4 h-4 text-white/95 absolute left-3.5 z-10 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={busca}
              onChange={(e) => onBuscaChange(e.target.value)}
              aria-label="O que você quer ouvir hoje?"
              placeholder="O que você quer ouvir hoje?"
              className={`w-full h-9 sm:h-10 pl-10 ${
                busca ? "pr-8" : "pr-4"
              } rounded-full bg-white/14 hover:bg-white/20 focus:bg-black/30 border border-white/45 text-xs sm:text-sm font-medium text-white placeholder:text-white/95 focus:outline-none focus:border-white transition-colors backdrop-blur-sm`}
            />
            {busca && (
              <button
                type="button"
                onClick={() => onBuscaChange("")}
                aria-label="Limpar busca"
                className="absolute right-3 text-white/85 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Direita: Ações discretas (Gerenciar + MenuUsuario) */}
        <div className="shrink-0 flex items-center gap-2">
          {usuario && (
            <Link
              to="/musicas"
              className="hidden md:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-black/30 hover:bg-black/60 border border-white/35 text-xs font-bold text-white transition-colors backdrop-blur-sm"
            >
              <Disc3 className="w-3.5 h-3.5" />
              <span>Músicas</span>
            </Link>
          )}
          <MenuUsuario variant="hero" />
        </div>
      </header>

      {/* Composição central exata da imagem: Doberman halftone (esq) + Tipografia gigante NOISE (dir) */}
      <div className="relative h-[240px] sm:h-[340px] lg:h-[430px] w-full overflow-hidden">
        {/* Tipografia gigante NOISE em contorno e preenchimento translúcido */}
        <div
          className="absolute inset-y-0 left-[25%] sm:left-[26%] right-2 sm:right-8 flex items-end pb-4 sm:pb-7 lg:pb-9 pointer-events-none z-10"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1120 380"
            className="w-full h-[80%] sm:h-[88%] overflow-visible"
            preserveAspectRatio="xMidYMax meet"
          >
            <defs>
              <linearGradient id="noise-wordmark-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.12)" />
                <stop offset="70%" stopColor="rgba(255, 255, 255, 0.05)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.02)" />
              </linearGradient>
              <linearGradient id="noise-wordmark-stroke" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.45)" />
                <stop offset="85%" stopColor="rgba(255, 255, 255, 0.25)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.12)" />
              </linearGradient>
            </defs>
            <text
              x="50%"
              y="348"
              textAnchor="middle"
              fill="url(#noise-wordmark-fill)"
              stroke="url(#noise-wordmark-stroke)"
              strokeWidth="2.2"
              style={{
                fontFamily: 'Anton, Impact, "Arial Black", sans-serif',
                fontSize: "400px",
                fontWeight: 900,
                letterSpacing: "0.02em",
              }}
            >
              NOISE
            </text>
          </svg>
        </div>

        {/* Doberman em retícula P&B com corrente na base esquerda */}
        <img
          src={dobermanCutout}
          alt="Doberman em retícula preta e branca do banner NOISE"
          className="absolute bottom-0 left-1 sm:left-5 z-20 h-[96%] sm:h-[99%] w-auto max-w-[52%] object-contain object-bottom grayscale contrast-115 pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
        />

        <h1 className="sr-only">NOISE — Sound of the Streets</h1>
      </div>
    </section>
  );
}

export default BannerHeroNoise;
