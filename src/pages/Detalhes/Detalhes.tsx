import { useEffect, useState } from "react";
import { ArrowLeft, Calendar, Clock, Disc3, ExternalLink, Play } from "lucide-react";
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

function Detalhes() {
  const { id } = useParams();
  const [musica, setMusica] = useState<Musica | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const idMusica = Number(id);

    async function carregarMusica() {
      setCarregando(true);
      setErro("");
      setMusica(null);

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

  const youtubeId = extrairYoutubeId(musica?.clipeMusica);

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
                </div>

                {musica.clipeMusica && (
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={musica.clipeMusica}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      <span>Abrir Clipe Original</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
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
    </div>
  );
}

export default Detalhes;
