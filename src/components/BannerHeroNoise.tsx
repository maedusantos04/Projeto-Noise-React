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
      <div className="relative h-[240px] sm:h-[340px] lg:h-[430px] w-full overflow-hidden flex items-end justify-center px-2 sm:px-6">
        {/* Doberman em retícula P&B com corrente na base */}
        <img
          src={dobermanCutout}
          alt="Doberman em retícula preta e branca do banner NOISE"
          className="relative z-20 h-[94%] sm:h-[99%] w-auto max-w-[44%] shrink-0 object-contain object-bottom grayscale contrast-115 pointer-events-none drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
        />

        {/* Tipografia gigante NOISE colada ao focinho do doberman e centralizada em conjunto */}
        <div
          className="relative z-10 h-[76%] sm:h-[82%] lg:h-[84%] aspect-[850/355] max-w-[58%] sm:max-w-[60%] lg:max-w-none shrink -ml-3 sm:-ml-6 lg:-ml-8 mb-3 sm:mb-6 lg:mb-8 pointer-events-none flex items-end"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 850 355"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="xMinYMax meet"
          >
            <defs>
              <linearGradient id="noise-wordmark-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.16)" />
                <stop offset="65%" stopColor="rgba(255, 255, 255, 0.08)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.03)" />
              </linearGradient>
              <linearGradient id="noise-wordmark-stroke" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.55)" />
                <stop offset="80%" stopColor="rgba(255, 255, 255, 0.35)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.18)" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="340"
              textAnchor="start"
              fill="url(#noise-wordmark-fill)"
              stroke="url(#noise-wordmark-stroke)"
              strokeWidth="2.5"
              style={{
                fontFamily: 'Anton, Impact, "Arial Black", sans-serif',
                fontSize: "390px",
                fontWeight: 400,
                letterSpacing: "0.03em",
                paintOrder: "stroke fill",
              }}
            >
              NOISE
            </text>
          </svg>
        </div>

        <h1 className="sr-only">NOISE — Sound of the Streets</h1>
      </div>
    </section>
  );
}

export default BannerHeroNoise;
