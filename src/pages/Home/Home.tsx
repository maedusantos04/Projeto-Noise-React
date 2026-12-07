import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Clock, Disc3, Play, Radio, WifiOff } from "lucide-react";
import { Link } from "react-router-dom";
import { listarGeneros } from "../../api/generos";
import { listarMusicas } from "../../api/musicas";
import abandonShame from "../../assets/abandon_shame.jpg";
import rapperHalftone from "../../assets/rapper_halftone.jpg";
import streetBg from "../../assets/street_bg.jpg";
import BannerHeroNoise from "../../components/BannerHeroNoise";
import CardMusica from "../../components/CardMusica";
import ClipeModal from "../../components/ClipeModal";
import { StarburstLogo, StarburstOutlineWatermark } from "../../components/StarburstLogo";
import { DEMO_GENEROS, DEMO_MUSICAS } from "../../services/demoCatalog";
import { extrairAno, formatarDuracao, nomeDoGenero } from "../../services/formatters";
import { obterUsuario } from "../../services/sessaoService";
import type { GeneroMusical } from "../../types/genero";
import type { Musica } from "../../types/musica";

function Home() {
  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [generos, setGeneros] = useState<GeneroMusical[]>([]);
  const [generoSelecionado, setGeneroSelecionado] = useState<number>(0);
  const [musicaDestaque, setMusicaDestaque] = useState<Musica | null>(null);

  const [busca, setBusca] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [modoOffline, setModoOffline] = useState(false);
  const [musicaTocando, setMusicaTocando] = useState<Musica | null>(null);

  const usuario = obterUsuario();

  // Carrega gêneros e destaque inicial
  useEffect(() => {
    async function carregarGenerosEDestaque() {
      try {
        const [respostaGeneros, respostaDestaque] = await Promise.all([
          listarGeneros(),
          listarMusicas(1, 100),
        ]);
        setGeneros(respostaGeneros);
        setMusicaDestaque(respostaDestaque.items[0] ?? null);
        setModoOffline(false);
      } catch (erro) {
        console.warn("API indisponível, carregando catálogo de demonstração:", erro);
        setGeneros(DEMO_GENEROS);
        setMusicaDestaque(DEMO_MUSICAS[0]);
        setModoOffline(true);
      }
    }

    carregarGenerosEDestaque();
  }, []);

  // Carrega músicas com suporte a busca na API (ou filtro offline)
  useEffect(() => {
    async function carregarMusicas() {
      setCarregando(true);
      try {
        const resposta = await listarMusicas(1, 100, busca);
        setMusicas(resposta.items);
        setModoOffline(false);
      } catch {
        const termo = busca.trim().toLowerCase();
        const filtradasOffline = termo
          ? DEMO_MUSICAS.filter(
              (m) =>
                m.nomeMusica.toLowerCase().includes(termo) ||
                (m.nomeArtista && m.nomeArtista.toLowerCase().includes(termo))
            )
          : DEMO_MUSICAS;
        setMusicas(filtradasOffline);
        setModoOffline(true);
      } finally {
        setCarregando(false);
      }
    }

    carregarMusicas();
  }, [busca]);

  const musicasFiltradas = useMemo(() => {
    if (generoSelecionado === 0) return musicas;
    return musicas.filter((m) =>
      m.idGeneroMusicals?.some((g) => g.idGeneroMusical === generoSelecionado)
    );
  }, [musicas, generoSelecionado]);

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-100 flex flex-col">
      {/* 1. BANNER HERO EXATO DA IMAGEM DE REFERÊNCIA */}
      <BannerHeroNoise
        busca={busca}
        onBuscaChange={setBusca}
        onLogoClick={() => {
          setBusca("");
          setGeneroSelecionado(0);
        }}
      />

      {/* Aviso discreto caso a MusicBank.WebAPI ainda não esteja rodando */}
      {modoOffline && (
        <div className="bg-[#121212] border-y border-white/10 px-5 sm:px-10 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-300">
          <div className="flex items-center gap-2">
            <WifiOff className="w-3.5 h-3.5 text-[#E80E14] shrink-0" />
            <span>
              <strong>Modo Preview Offline:</strong> exibindo catálogo de demonstração. Inicie a{" "}
              <code className="text-white font-mono">MusicBank.WebAPI</code> para carregar seu banco SQL Server.
            </span>
          </div>
          <Link
            to="/login"
            className="text-[#E80E14] hover:text-white font-bold uppercase tracking-wider transition-colors"
          >
            Ir para Login →
          </Link>
        </div>
      )}

      
      <section className="relative overflow-hidden bg-[#050505] px-5 sm:px-10 lg:px-14 py-12 sm:py-16">
        {/* Fundo urbano com asfalto molhado e brilho vermelho */}
        <img
          src={streetBg}
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/20"
        />

        {/* Estrela em contorno vermelho na borda direita */}
        <StarburstOutlineWatermark className="pointer-events-none select-none absolute -right-28 top-6 w-72 h-72 sm:w-96 sm:h-96 opacity-90 z-[1]" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-wide leading-none">
                SOUND OF THE STREETS
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 mt-2">
                Explore lançamentos, clipes e faixas cadastradas no catálogo NOISE.
              </p>
            </div>

            {usuario && (
              <Link
                to="/musicas"
                className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-full bg-white/5 hover:bg-[#E80E14] border border-white/15 hover:border-[#E80E14] text-xs font-bold uppercase tracking-wider text-white transition-colors"
              >
                <Disc3 className="w-4 h-4" />
                <span>Gerenciar Músicas</span>
              </Link>
            )}
          </div>

          {/* Pílulas de filtro de gênero (exatamente no estilo do mockup) */}
          <div
            role="tablist"
            aria-label="Filtrar por gênero musical"
            className="flex flex-wrap items-center gap-2.5 mb-9"
          >
            <button
              type="button"
              role="tab"
              aria-selected={generoSelecionado === 0}
              onClick={() => setGeneroSelecionado(0)}
              className={`px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                generoSelecionado === 0
                  ? "bg-[#E80E14] text-white border border-[#E80E14] shadow-[0_0_20px_rgba(232,14,20,0.35)]"
                  : "bg-[#0E0E0E] hover:bg-[#1A1A1A] text-neutral-200 border border-white/30"
              }`}
            >
              Todos
            </button>

            {generos.map((genero) => {
              const ativo = generoSelecionado === genero.idGeneroMusical;
              return (
                <button
                  key={genero.idGeneroMusical}
                  type="button"
                  role="tab"
                  aria-selected={ativo}
                  onClick={() => setGeneroSelecionado(genero.idGeneroMusical)}
                  className={`px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    ativo
                      ? "bg-[#E80E14] text-white border border-[#E80E14] shadow-[0_0_20px_rgba(232,14,20,0.35)]"
                      : "bg-[#0E0E0E] hover:bg-[#1A1A1A] text-neutral-200 border border-white/30"
                  }`}
                >
                  {nomeDoGenero(genero)}
                </button>
              );
            })}
          </div>

          {/* Grid de músicas */}
          {carregando ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl bg-[#111111] border border-white/10 p-3.5 animate-pulse"
                >
                  <div className="aspect-square rounded-lg bg-white/5 mb-3" />
                  <div className="h-5 w-3/4 bg-white/10 rounded mb-2" />
                  <div className="h-3 w-1/2 bg-white/5 rounded" />
                </div>
              ))}
            </div>
          ) : musicasFiltradas.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#0E0E0E] p-10 text-center">
              <p className="font-display text-2xl text-white uppercase">Nenhuma faixa encontrada</p>
              <p className="text-sm text-neutral-400 mt-1">
                Tente limpar a busca ou selecionar outro gênero musical.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBusca("");
                  setGeneroSelecionado(0);
                }}
                className="mt-4 px-5 py-2 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Mostrar tudo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {musicasFiltradas.slice(0, 8).map((musica) => (
                <CardMusica
                  key={musica.idMusica}
                  musica={musica}
                  onPlay={(m) => setMusicaTocando(m)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. FAIXA VERMELHA SÓLIDA (EXATAMENTE COMO NO MOCKUP VERTICAL) */}
      {musicaDestaque && (
        <section
          aria-label="Destaque NOISE"
          className="relative overflow-hidden bg-[#E80E14] text-white px-5 sm:px-10 lg:px-14 py-12 sm:py-16"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Esquerda: Tipografia brutalista e ação sobre o destaque */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black text-white text-[11px] font-mono uppercase tracking-widest">
                <Radio className="w-3.5 h-3.5 text-[#E80E14]" />
                <span>Destaque da Cena · {extrairAno(musicaDestaque.dataLancamento)}</span>
              </div>

              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.95] text-black">
                {musicaDestaque.nomeMusica}
              </h2>

              <p className="text-lg sm:text-xl font-bold text-white/95 uppercase tracking-wide">
                {musicaDestaque.nomeArtista || "Artista em Destaque"} ·{" "}
                <span className="font-mono text-black/90">
                  {formatarDuracao(musicaDestaque.duracao)}
                </span>
              </p>

              <div className="flex flex-wrap gap-2">
                {musicaDestaque.idGeneroMusicals?.map((g) => (
                  <span
                    key={g.idGeneroMusical}
                    className="px-3.5 py-1 rounded-full bg-black/20 border border-black/25 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    {nomeDoGenero(g)}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setMusicaTocando(musicaDestaque)}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-black hover:bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-xl cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current text-[#E80E14]" />
                  <span>Assistir Clipe</span>
                </button>

                <Link
                  to={`/detalhes/${musicaDestaque.idMusica}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-transparent hover:bg-black/15 border-2 border-black text-black text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <span>Ver Detalhes</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Direita: Arte editorial com o retrato halftone vermelho enviado pelo usuário */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[360px] aspect-[4/4.3] rounded-2xl overflow-hidden bg-white border-4 border-black shadow-[12px_12px_0px_#050505]">
                <img
                  src={rapperHalftone}
                  alt="Arte NOISE Cultura Street"
                  className="w-full h-full object-cover object-top"
                />
                {musicaDestaque.imagemCapa && (
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-black/90 border border-white/15 flex items-center gap-3">
                    <img
                      src={musicaDestaque.imagemCapa}
                      alt={musicaDestaque.nomeMusica}
                      className="w-11 h-11 rounded-md object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">
                        {musicaDestaque.nomeMusica}
                      </p>
                      <p className="text-[11px] text-neutral-400 truncate">
                        {musicaDestaque.nomeArtista}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. SEÇÃO PRETA INFERIOR: ARTE LATERAL + TOP FAIXAS + SEÇÕES POR GÊNERO */}
      <section className="bg-[#050505] px-5 sm:px-10 lg:px-14 py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Esquerda: Arte editorial emoldurada (espelhando o destaque vermelho acima) */}
          <div className="lg:col-span-4 lg:sticky lg:top-8 flex justify-center lg:justify-start">
            <div className="w-full max-w-[340px] lg:max-w-none rounded-2xl overflow-hidden bg-[#f2ede2] border-4 border-black shadow-[12px_12px_0px_#E80E14]">
              <img
                src={abandonShame}
                alt="Abandon Shame — NOISE Editorial"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Direita: Catálogo completo + seções por gênero */}
          <div className="lg:col-span-8 space-y-14 min-w-0">
            {/* Lista Top Faixas */}
            <div>
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#E80E14]">
                  TRACKLIST · MUSICBANK
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-white uppercase tracking-wide mt-1">
                  CATÁLOGO COMPLETO
                </h2>
              </div>
              {usuario && (
                <Link
                  to="/musicas"
                  className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-[#E80E14] transition-colors inline-flex items-center gap-1"
                >
                  <span>Editar catálogo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>

            <div className="space-y-3">
              {musicasFiltradas.map((musica, index) => (
                <div
                  key={musica.idMusica}
                  className="group flex items-center justify-between gap-4 px-4 sm:px-6 py-4 rounded-2xl bg-gradient-to-r from-[#131313] via-[#101010] to-[#0D0D0D] hover:from-[#1D0B0D] hover:via-[#141111] hover:to-[#111111] border border-white/12 hover:border-[#E80E14]/70 shadow-lg hover:shadow-[0_0_26px_rgba(232,14,20,0.22)] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <span className="w-8 h-8 rounded-lg bg-[#E80E14]/15 border border-[#E80E14]/35 text-[#E80E14] group-hover:bg-[#E80E14] group-hover:text-white flex items-center justify-center font-mono text-xs font-bold shrink-0 transition-colors">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <button
                      type="button"
                      onClick={() => setMusicaTocando(musica)}
                      aria-label={`Tocar ${musica.nomeMusica}`}
                      className="relative w-14 h-14 rounded-lg overflow-hidden bg-black ring-1 ring-white/15 group-hover:ring-[#E80E14]/70 shrink-0 cursor-pointer transition-all"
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
                        <Play className="w-5 h-5 text-white fill-current" />
                      </span>
                    </button>

                    <div className="min-w-0">
                      <Link
                        to={`/detalhes/${musica.idMusica}`}
                        className="block text-base sm:text-lg font-bold text-white group-hover:text-[#ff4b50] transition-colors truncate"
                      >
                        {musica.nomeMusica}
                      </Link>
                      <p className="text-xs text-neutral-300 truncate mt-0.5">
                        {musica.nomeArtista || "Artista desconhecido"} ·{" "}
                        <span className="font-mono text-neutral-400">
                          {extrairAno(musica.dataLancamento)}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-1.5">
                    {musica.idGeneroMusicals?.map((g) => (
                      <span
                        key={g.idGeneroMusical}
                        className="px-3 py-1 rounded-full bg-[#E80E14]/15 border border-[#E80E14]/35 text-[11px] font-bold uppercase text-red-200"
                      >
                        {nomeDoGenero(g)}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 font-mono text-xs text-neutral-300">
                      <Clock className="w-3.5 h-3.5 text-[#E80E14]" />
                      {formatarDuracao(musica.duracao)}
                    </span>

                    <Link
                      to={`/detalhes/${musica.idMusica}`}
                      className="px-4 py-2 rounded-full bg-[#E80E14]/15 border border-[#E80E14]/50 hover:border-[#E80E14] hover:bg-[#E80E14] text-[11px] font-bold uppercase tracking-wider text-white transition-colors"
                    >
                      Detalhes
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Seções por gênero (inspirado na estrutura do projeto Plot) */}
          {generos.map((genero) => {
            if (generoSelecionado !== 0 && generoSelecionado !== genero.idGeneroMusical) {
              return null;
            }
            const faixasDoGenero = musicasFiltradas.filter((m) =>
              m.idGeneroMusicals?.some((g) => g.idGeneroMusical === genero.idGeneroMusical)
            );
            if (faixasDoGenero.length === 0) return null;

            return (
              <div key={genero.idGeneroMusical}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display text-2xl sm:text-3xl text-white uppercase tracking-wide">
                    {nomeDoGenero(genero)}
                  </h3>
                  <span className="text-xs font-mono text-neutral-500">
                    {faixasDoGenero.length} {faixasDoGenero.length === 1 ? "faixa" : "faixas"}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {faixasDoGenero.map((musica) => (
                    <div
                      key={musica.idMusica}
                      className="group flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#111111] hover:bg-[#1A0D0E] border border-white/12 hover:border-[#E80E14]/60 shadow-md hover:shadow-[0_0_20px_rgba(232,14,20,0.18)] hover:-translate-y-0.5 transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setMusicaTocando(musica)}
                        className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div className="w-14 h-14 rounded-lg overflow-hidden bg-black shrink-0 relative">
                          {musica.imagemCapa ? (
                            <img
                              src={musica.imagemCapa}
                              alt={musica.nomeMusica}
                              className="w-full h-full object-cover grainy-bw-img"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#191919]">
                              <Disc3 className="w-6 h-6 text-neutral-600" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-sm text-white group-hover:text-[#E80E14] transition-colors truncate">
                            {musica.nomeMusica}
                          </p>
                          <p className="text-xs text-neutral-400 truncate">
                            {musica.nomeArtista || "Artista"} · {formatarDuracao(musica.duracao)}
                          </p>
                        </div>
                      </button>

                      <Link
                        to={`/detalhes/${musica.idMusica}`}
                        aria-label={`Detalhes de ${musica.nomeMusica}`}
                        className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#E80E14] text-neutral-300 hover:text-white flex items-center justify-center transition-colors shrink-0"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </section>

      {/* Ticker brutalista + Rodapé */}
      <div className="bg-[#E80E14] text-black py-2.5 overflow-hidden border-y border-black">
        <div className="animate-noise-marquee font-display text-lg sm:text-xl uppercase tracking-widest">
          <span className="mx-6">NOISE · SOUND OF THE STREETS</span>
          <span className="mx-6">✦</span>
          <span className="mx-6">O RAP É COMPROMISSO</span>
          <span className="mx-6">✦</span>
          <span className="mx-6">NOISE · SOUND OF THE STREETS</span>
          <span className="mx-6">✦</span>
          <span className="mx-6">O RAP É COMPROMISSO</span>
          <span className="mx-6">✦</span>
          <span className="mx-6">NOISE · SOUND OF THE STREETS</span>
          <span className="mx-6">✦</span>
          <span className="mx-6">O RAP É COMPROMISSO</span>
          <span className="mx-6">✦</span>
          <span className="mx-6">NOISE · SOUND OF THE STREETS</span>
          <span className="mx-6">✦</span>
          <span className="mx-6">O RAP É COMPROMISSO</span>
          <span className="mx-6">✦</span>
        </div>
      </div>

      <footer className="bg-[#050505] px-5 sm:px-10 py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <StarburstLogo className="w-9 h-6 text-[#E80E14]" />
            <span className="font-display text-xl tracking-wider text-white">NOISE</span>
            <span className="text-xs text-neutral-500 font-mono">· MusicBank Platform</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-neutral-400">
            <Link to="/home" className="hover:text-white transition-colors">
              Catálogo
            </Link>
            <Link to="/musicas" className="hover:text-white transition-colors">
              Gerenciar Músicas
            </Link>
            <Link to="/perfil" className="hover:text-white transition-colors">
              Meu Perfil
            </Link>
            <Link to="/login" className="hover:text-[#E80E14] transition-colors">
              {usuario ? "Trocar Conta" : "Entrar / Cadastrar"}
            </Link>
          </div>
        </div>
      </footer>

      {/* Modal de Player de Clipe */}
      {musicaTocando && (
        <ClipeModal musica={musicaTocando} onClose={() => setMusicaTocando(null)} />
      )}
    </div>
  );
}

export default Home;
