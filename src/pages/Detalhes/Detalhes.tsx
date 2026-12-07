import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Disc3,
  ExternalLink,
  FileText,
  X,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { buscarMusicaPorId } from "../../api/musicas";
import MenuLateral from "../../components/MenuLateral";
import MenuUsuario from "../../components/MenuUsuario";
import { DEMO_MUSICAS } from "../../services/demoCatalog";
import {
  extrairAno,
  extrairYoutubeId,
  formatarData,
  formatarDuracao,
  nomeDoGenero,
} from "../../services/formatters";
import type { Musica } from "../../types/musica";

async function buscarLetraOnline(nomeMusica: string, nomeArtista?: string | null): Promise<string | null> {
  const titulo = nomeMusica.trim();
  const artista = (nomeArtista || "").trim();

  if (artista) {
    try {
      const params = new URLSearchParams({ track_name: titulo, artist_name: artista });
      const res = await fetch(`https://lrclib.net/api/get?${params.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as { plainLyrics?: string };
        if (data.plainLyrics?.trim()) return data.plainLyrics.trim();
      }
    } catch {
      // ignora e tenta fallback
    }
  }

  try {
    const params = new URLSearchParams({ track_name: titulo });
    const res = await fetch(`https://lrclib.net/api/search?${params.toString()}`);
    if (res.ok) {
      const lista = (await res.json()) as Array<{ plainLyrics?: string }>;
      const encontrada = lista.find((item) => item.plainLyrics?.trim());
      if (encontrada?.plainLyrics) return encontrada.plainLyrics.trim();
    }
  } catch {
    // ignora e tenta fallback
  }

  if (artista) {
    try {
      const res = await fetch(
        `https://api.lyrics.ovh/v1/${encodeURIComponent(artista)}/${encodeURIComponent(titulo)}`
      );
      if (res.ok) {
        const data = (await res.json()) as { lyrics?: string };
        if (data.lyrics?.trim()) return data.lyrics.trim();
      }
    } catch {
      // sem letra disponível
    }
  }

  return null;
}

function Detalhes() {
  const { id } = useParams();
  const [musica, setMusica] = useState<Musica | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [modalLetra, setModalLetra] = useState(false);
  const [carregandoLetra, setCarregandoLetra] = useState(false);
  const [letra, setLetra] = useState<string | null>(null);
  const [letraBuscada, setLetraBuscada] = useState(false);

  useEffect(() => {
    const idMusica = Number(id);

    async function carregarMusica() {
      setCarregando(true);
      setErro("");
      setMusica(null);
      setLetra(null);
      setLetraBuscada(false);
      setModalLetra(false);

      try {
        const resposta = await buscarMusicaPorId(idMusica);
        setMusica(resposta);
      } catch {
        const fallback = DEMO_MUSICAS.find((m) => m.idMusica === idMusica);
        if (fallback) {
          setMusica(fallback);
        } else {
          setErro("Não foi possível carregar os detalhes desta música.");
        }
      } finally {
        setCarregando(false);
      }
    }

    if (idMusica > 0 && Number.isInteger(idMusica)) {
      carregarMusica();
    } else {
      setErro("Música inválida.");
      setCarregando(false);
    }
  }, [id]);

  async function abrirLetra() {
    if (!musica) return;
    setModalLetra(true);

    if (letraBuscada) return;
    setCarregandoLetra(true);
    const resultado = await buscarLetraOnline(musica.nomeMusica, musica.nomeArtista);
    setLetra(resultado);
    setLetraBuscada(true);
    setCarregandoLetra(false);
  }

  const youtubeId = extrairYoutubeId(musica?.clipeMusica);
  const albumId = musica?.album?.idAlbum ?? musica?.idAlbum ?? null;
  const termoBuscaLetra = encodeURIComponent(
    `${musica?.nomeMusica ?? ""} ${musica?.nomeArtista ?? ""}`.trim()
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col lg:flex-row">
      <MenuLateral />

      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <Link
              to="/home"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-[#E80E14] transition-colors mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Voltar ao catálogo</span>
            </Link>
            <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-wide">
              Detalhes da Música
            </h1>
          </div>

          <MenuUsuario />
        </header>

        {carregando && <p className="text-sm text-neutral-400">Carregando faixa...</p>}

        {erro && (
          <div className="p-6 rounded-2xl bg-[#111111] border border-red-500/30 text-sm text-red-300">
            {erro}
          </div>
        )}

        {!carregando && musica && (
          <div className="space-y-10 max-w-5xl">
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Capa */}
              <div className="md:col-span-5">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#111111] border border-white/15 shadow-2xl">
                  {musica.imagemCapa ? (
                    <img
                      src={musica.imagemCapa}
                      alt={`Capa de ${musica.nomeMusica}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-neutral-600">
                      <Disc3 className="w-16 h-16 mb-2" />
                      <span className="text-xs font-mono uppercase">Sem imagem</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Informações */}
              <div className="md:col-span-7 space-y-6">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {musica.idGeneroMusicals?.map((g) => (
                      <span
                        key={g.idGeneroMusical}
                        className="px-3.5 py-1 rounded-full bg-[#E80E14]/15 border border-[#E80E14]/40 text-xs font-bold uppercase tracking-wider text-[#ff575c]"
                      >
                        {nomeDoGenero(g)}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-display text-4xl sm:text-6xl uppercase leading-none text-white">
                    {musica.nomeMusica}
                  </h2>

                  <p className="text-lg sm:text-xl font-bold text-neutral-300 mt-2">
                    {musica.nomeArtista || "Artista não informado"}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[#101010] border border-white/10">
                    <p className="text-[11px] font-mono uppercase text-neutral-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#E80E14]" />
                      Lançamento
                    </p>
                    <p className="text-lg font-bold text-white mt-1">
                      {extrairAno(musica.dataLancamento)}
                    </p>
                    <p className="text-xs text-neutral-500 font-mono">
                      {formatarData(musica.dataLancamento)}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#101010] border border-white/10">
                    <p className="text-[11px] font-mono uppercase text-neutral-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#E80E14]" />
                      Duração
                    </p>
                    <p className="text-lg font-bold font-mono text-white mt-1">
                      {formatarDuracao(musica.duracao)}
                    </p>
                    <p className="text-xs text-neutral-500 font-mono">{musica.duracao} segundos</p>
                  </div>

                  {albumId && (
                    <Link
                      to={`/album/${albumId}`}
                      className="group col-span-2 sm:col-span-1 p-4 rounded-xl bg-gradient-to-br from-[#E80E14]/25 via-[#1B090B] to-[#101010] hover:from-[#E80E14]/35 hover:to-[#181818] border border-[#E80E14]/60 hover:border-[#E80E14] shadow-[0_0_24px_rgba(232,14,20,0.18)] hover:shadow-[0_0_32px_rgba(232,14,20,0.38)] hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-[11px] font-mono uppercase text-red-200/80 flex items-center gap-1.5">
                          <Disc3 className="w-3.5 h-3.5 text-[#E80E14]" />
                          Álbum
                        </p>
                        <p className="text-base font-bold text-white mt-1 truncate">
                          {musica.album?.nomeAlbum || `Álbum #${albumId}`}
                        </p>
                      </div>
                      <span className="mt-2 inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-[#E80E14] text-white text-[10px] font-bold uppercase tracking-wider group-hover:bg-[#ff1d23] transition-colors">
                        <span>Entrar no álbum</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={abrirLetra}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Ver Letra da Música</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Player embutido caso o clipe seja do YouTube */}
            {youtubeId && (
              <section className="space-y-3">
                <h3 className="font-display text-2xl uppercase tracking-wide">
                  Clipe Oficial
                </h3>
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/15">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${youtubeId}`}
                    title={`Clipe de ${musica.nomeMusica}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      {/* Modal de Letra da Música */}
      {modalLetra && musica && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Letra de ${musica.nomeMusica}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setModalLetra(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-[#0F0F0F] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0">
              <div className="min-w-0">
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#E80E14]">
                  LETRA DA MÚSICA
                </p>
                <h3 className="font-display text-2xl text-white uppercase truncate">
                  {musica.nomeMusica}
                </h3>
                <p className="text-xs text-neutral-400 truncate">
                  {musica.nomeArtista || "Artista não informado"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalLetra(false)}
                aria-label="Fechar letra"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#E80E14] text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
              {carregandoLetra ? (
                <p className="text-sm text-neutral-400">Buscando letra da música...</p>
              ) : letra ? (
                <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base leading-relaxed text-neutral-200">
                  {letra}
                </pre>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-neutral-300">
                    Não encontramos a letra automaticamente na base pública para esta faixa. Você pode consultá-la diretamente:
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`https://www.letras.mus.br/?q=${termoBuscaLetra}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>Buscar no Letras.mus.br</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={`https://genius.com/search?q=${termoBuscaLetra}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/15 border border-white/15 text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>Buscar no Genius</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Detalhes;
