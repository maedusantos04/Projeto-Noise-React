import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, Clock, Disc3, ListMusic, Play } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { buscarAlbumPorId } from "../../api/albuns";
import ClipeModal from "../../components/ClipeModal";
import MenuLateral from "../../components/MenuLateral";
import MenuUsuario from "../../components/MenuUsuario";
import { DEMO_ALBUMS, DEMO_MUSICAS } from "../../services/demoCatalog";
import { extrairAno, formatarData, formatarDuracao, nomeDoGenero } from "../../services/formatters";
import type { AlbumDetalhado } from "../../types/album";
import type { Musica } from "../../types/musica";

function Album() {
  const { id } = useParams();
  const [album, setAlbum] = useState<AlbumDetalhado | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [musicaTocando, setMusicaTocando] = useState<Musica | null>(null);

  useEffect(() => {
    const idAlbum = Number(id);

    async function carregarAlbum() {
      setCarregando(true);
      setErro("");
      setAlbum(null);

      try {
        const resposta = await buscarAlbumPorId(idAlbum);
        setAlbum(resposta);
      } catch {
        const fallback = DEMO_ALBUMS.find((a) => a.idAlbum === idAlbum);
        if (fallback) {
          setAlbum({
            ...fallback,
            musicas: DEMO_MUSICAS.filter((m) => m.idAlbum === idAlbum),
          });
        } else {
          setErro("Não foi possível carregar os detalhes deste álbum.");
        }
      } finally {
        setCarregando(false);
      }
    }

    if (idAlbum > 0 && Number.isInteger(idAlbum)) {
      carregarAlbum();
    } else {
      setErro("Álbum inválido.");
      setCarregando(false);
    }
  }, [id]);

  const duracaoTotal = album?.musicas.reduce((acc, m) => acc + (m.duracao || 0), 0) ?? 0;
  const capaExibida = album?.capaAlbum || album?.musicas.find((m) => m.imagemCapa)?.imagemCapa || null;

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
              Álbum
            </h1>
          </div>

          <MenuUsuario />
        </header>

        {carregando && <p className="text-sm text-neutral-400">Carregando álbum...</p>}

        {erro && (
          <div className="p-6 rounded-2xl bg-[#111111] border border-red-500/30 text-sm text-red-300">
            {erro}
          </div>
        )}

        {!carregando && album && (
          <div className="space-y-10 max-w-5xl">
            <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Capa do Álbum */}
              <div className="md:col-span-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#111111] border border-white/15 shadow-2xl">
                  {capaExibida ? (
                    <img
                      src={capaExibida}
                      alt={`Capa de ${album.nomeAlbum}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-neutral-600">
                      <Disc3 className="w-16 h-16 mb-2" />
                      <span className="text-xs font-mono uppercase">Sem capa</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Informações do Álbum */}
              <div className="md:col-span-8 space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E80E14]/15 border border-[#E80E14]/40 text-xs font-bold uppercase tracking-wider text-[#ff575c] mb-3">
                    <Disc3 className="w-3.5 h-3.5" />
                    Álbum
                  </span>

                  <h2 className="font-display text-4xl sm:text-6xl uppercase leading-none text-white">
                    {album.nomeAlbum}
                  </h2>

                  <p className="text-lg sm:text-xl font-bold text-neutral-300 mt-2">
                    {album.nomeArtista || "Artista não informado"}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-[#101010] border border-white/10">
                    <p className="text-[11px] font-mono uppercase text-neutral-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#E80E14]" />
                      Lançamento
                    </p>
                    <p className="text-lg font-bold text-white mt-1">
                      {album.dataLancamento ? extrairAno(album.dataLancamento) : "-"}
                    </p>
                    {album.dataLancamento && (
                      <p className="text-xs text-neutral-500 font-mono">
                        {formatarData(album.dataLancamento)}
                      </p>
                    )}
                  </div>

                  <div className="p-4 rounded-xl bg-[#101010] border border-white/10">
                    <p className="text-[11px] font-mono uppercase text-neutral-400 flex items-center gap-1.5">
                      <ListMusic className="w-3.5 h-3.5 text-[#E80E14]" />
                      Faixas
                    </p>
                    <p className="text-lg font-bold font-mono text-white mt-1">
                      {album.musicas.length}
                    </p>
                    <p className="text-xs text-neutral-500 font-mono">
                      {album.musicas.length === 1 ? "música" : "músicas"}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#101010] border border-white/10">
                    <p className="text-[11px] font-mono uppercase text-neutral-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#E80E14]" />
                      Duração Total
                    </p>
                    <p className="text-lg font-bold font-mono text-white mt-1">
                      {formatarDuracao(duracaoTotal)}
                    </p>
                    <p className="text-xs text-neutral-500 font-mono">{duracaoTotal} segundos</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Lista de faixas do álbum */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-wide">
                  Faixas do Álbum
                </h3>
                <span className="text-xs font-mono text-neutral-500">
                  {album.musicas.length} {album.musicas.length === 1 ? "faixa" : "faixas"}
                </span>
              </div>

              {album.musicas.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-[#0B0B0B] p-8 text-center text-sm text-neutral-400">
                  Nenhuma música vinculada a este álbum ainda.
                </div>
              ) : (
                <div className="rounded-2xl border border-white/10 bg-[#0B0B0B] overflow-hidden divide-y divide-white/5">
                  {album.musicas.map((musica, index) => (
                    <div
                      key={musica.idMusica}
                      className="group flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 hover:bg-[#141414] transition-colors"
                    >
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <span className="w-6 text-right font-mono text-xs text-neutral-500 group-hover:text-[#E80E14] font-bold shrink-0">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <button
                          type="button"
                          onClick={() => setMusicaTocando(musica)}
                          aria-label={`Tocar ${musica.nomeMusica}`}
                          className="relative w-12 h-12 rounded-md overflow-hidden bg-black shrink-0 cursor-pointer"
                        >
                          {musica.imagemCapa ? (
                            <img
                              src={musica.imagemCapa}
                              alt={musica.nomeMusica}
                              className="w-full h-full object-cover grainy-bw-img"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#181818]">
                              <Disc3 className="w-5 h-5 text-neutral-500" />
                            </div>
                          )}
                          <span className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <Play className="w-4 h-4 text-white fill-current" />
                          </span>
                        </button>

                        <div className="min-w-0">
                          <Link
                            to={`/detalhes/${musica.idMusica}`}
                            className="block text-sm sm:text-base font-bold text-white hover:text-[#E80E14] transition-colors truncate"
                          >
                            {musica.nomeMusica}
                          </Link>
                          <p className="text-xs text-neutral-400 truncate">
                            {musica.nomeArtista || album.nomeArtista || "Artista desconhecido"} ·{" "}
                            {extrairAno(musica.dataLancamento)}
                          </p>
                        </div>
                      </div>

                      <div className="hidden md:flex items-center gap-1.5">
                        {musica.idGeneroMusicals?.map((g) => (
                          <span
                            key={g.idGeneroMusical}
                            className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold uppercase text-neutral-300"
                          >
                            {nomeDoGenero(g)}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline-flex items-center gap-1 font-mono text-xs text-neutral-400">
                          <Clock className="w-3.5 h-3.5" />
                          {formatarDuracao(musica.duracao)}
                        </span>

                        <Link
                          to={`/detalhes/${musica.idMusica}`}
                          className="px-3.5 py-1.5 rounded-full border border-white/15 hover:border-[#E80E14] hover:bg-[#E80E14] text-[11px] font-bold uppercase tracking-wider text-neutral-200 hover:text-white transition-colors"
                        >
                          Detalhes
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {musicaTocando && (
        <ClipeModal musica={musicaTocando} onClose={() => setMusicaTocando(null)} />
      )}
    </div>
  );
}

export default Album;
