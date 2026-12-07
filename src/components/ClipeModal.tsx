import { ExternalLink, Play, X } from "lucide-react";
import { Link } from "react-router-dom";
import type { Musica } from "../types/musica";
import { extrairAno, extrairYoutubeId, formatarDuracao, nomeDoGenero } from "../services/formatters";

interface ClipeModalProps {
  musica: Musica;
  onClose: () => void;
}

function ClipeModal({ musica, onClose }: ClipeModalProps) {
  const youtubeId = extrairYoutubeId(musica.clipeMusica);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-2xl bg-[#0D0D0D] border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho do modal */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="min-w-0">
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#E80E14]">
              NOISE PLAYER · {extrairAno(musica.dataLancamento)} · {formatarDuracao(musica.duracao)}
            </p>
            <h3 className="font-display text-2xl text-white uppercase truncate">
              {musica.nomeMusica}
            </h3>
            <p className="text-xs text-neutral-400 truncate">
              {musica.nomeArtista || "Artista Independente"}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar player"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#E80E14] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Área do Vídeo / Clipe */}
        <div className="aspect-video w-full bg-black flex items-center justify-center">
          {youtubeId ? (
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
              title={`Clipe de ${musica.nomeMusica}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="p-8 text-center space-y-4">
              {musica.imagemCapa && (
                <img
                  src={musica.imagemCapa}
                  alt={musica.nomeMusica}
                  className="w-36 h-36 object-cover rounded-xl mx-auto border border-white/15"
                />
              )}
              <p className="text-sm text-neutral-300">
                {musica.clipeMusica
                  ? "Este clipe está hospedado em um link externo."
                  : "Esta faixa ainda não possui um link de clipe cadastrado."}
              </p>
              {musica.clipeMusica && (
                <a
                  href={musica.clipeMusica}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E80E14] hover:bg-[#ff1b21] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Abrir clipe externo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Rodapé do modal */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#121212] border-t border-white/10">
          <div className="flex flex-wrap gap-1.5">
            {musica.idGeneroMusicals?.map((g) => (
              <span
                key={g.idGeneroMusical}
                className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-semibold uppercase tracking-wider text-neutral-200"
              >
                {nomeDoGenero(g)}
              </span>
            ))}
          </div>

          <Link
            to={`/detalhes/${musica.idMusica}`}
            onClick={onClose}
            className="text-xs font-bold uppercase tracking-wider text-[#E80E14] hover:text-white transition-colors"
          >
            Ver página de detalhes →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ClipeModal;
