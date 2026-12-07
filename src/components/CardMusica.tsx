import { Disc3, Play } from "lucide-react";
import { Link } from "react-router-dom";
import fallbackCapa from "../assets/covers/album_brutalist_drop_1796405966800.jpg";
import type { Musica } from "../types/musica";
import { extrairAno, formatarDuracao, nomeDoGenero } from "../services/formatters";

interface CardMusicaProps {
  musica: Musica;
  onPlay?: (musica: Musica) => void;
}

function CardMusica({ musica, onPlay }: CardMusicaProps) {

  return (
    <article className="group relative bg-[#111111] hover:bg-[#191919] border border-white/10 hover:border-[#E80E14]/60 rounded-xl p-3.5 transition-all duration-200 flex flex-col">
      {/* Capa com tratamento granulado e botão play */}
      <div className="relative aspect-square rounded-lg overflow-hidden mb-3.5 bg-black">
        <Link to={`/detalhes/${musica.idMusica}`} className="block w-full h-full">
          {musica.imagemCapa ? (
            <img
              src={musica.imagemCapa}
              alt={`Capa de ${musica.nomeMusica}`}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = fallbackCapa;
              }}
              className="w-full h-full object-cover grainy-bw-img"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#141414] text-neutral-600">
              <Disc3 className="w-12 h-12 mb-1" />
              <span className="text-[10px] font-mono uppercase">Sem capa</span>
            </div>
          )}
          <div className="absolute inset-0 noise-film-grain" />
        </Link>

        {onPlay && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onPlay(musica);
            }}
            aria-label={`Tocar clipe de ${musica.nomeMusica}`}
            className="absolute bottom-2.5 right-2.5 w-11 h-11 rounded-full bg-[#E80E14] hover:bg-[#ff1b21] text-white flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </button>
        )}

        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 border border-white/15 text-[10px] font-mono text-neutral-200">
          {extrairAno(musica.dataLancamento)}
        </span>
      </div>

      {/* Informações da música */}
      <Link to={`/detalhes/${musica.idMusica}`} className="flex-1 flex flex-col">
        <h3 className="font-display text-lg text-white group-hover:text-[#E80E14] transition-colors uppercase truncate">
          {musica.nomeMusica}
        </h3>
        <p className="text-xs text-neutral-400 truncate mt-0.5">
          {musica.nomeArtista || "Artista não informado"}
        </p>

        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1 min-w-0">
            {musica.idGeneroMusicals?.slice(0, 2).map((g) => (
              <span
                key={g.idGeneroMusical}
                className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-semibold uppercase tracking-wider text-neutral-300 truncate"
              >
                {nomeDoGenero(g)}
              </span>
            ))}
          </div>

          <span className="text-[11px] font-mono text-neutral-400 shrink-0">
            {formatarDuracao(musica.duracao)}
          </span>
        </div>
      </Link>
    </article>
  );
}

export default CardMusica;
