import { useEffect, useState, type FormEvent } from "react";
import { Disc3, Pencil, Play, Plus, Search, Trash2, Upload, X } from "lucide-react";
import { Link } from "react-router-dom";
import { cadastrarAlbum, listarAlbuns } from "../../api/albuns";
import { cadastrarGenero, listarGeneros } from "../../api/generos";
import {
  cadastrarMusica,
  editarMusica,
  excluirMusica,
  listarMusicas,
} from "../../api/musicas";
import ClipeModal from "../../components/ClipeModal";
import MenuLateral from "../../components/MenuLateral";
import MenuUsuario from "../../components/MenuUsuario";
import { extrairAno, formatarData, formatarDuracao, nomeDoGenero } from "../../services/formatters";
import type { Album } from "../../types/album";
import type { GeneroMusical } from "../../types/genero";
import type { Musica } from "../../types/musica";

function Musicas() {
  const [nomeMusica, setNomeMusica] = useState("");
  const [nomeArtista, setNomeArtista] = useState("");
  const [clipeMusica, setClipeMusica] = useState("");
  const [dataLancamento, setDataLancamento] = useState("");
  const [duracao, setDuracao] = useState("");
  const [modoCapa, setModoCapa] = useState<"url" | "arquivo">("url");
  const [imagemCapa, setImagemCapa] = useState("");
  const [arquivoImagem, setArquivoImagem] = useState<File | null>(null);
  const [idAlbum, setIdAlbum] = useState("");
  const [generosSelecionados, setGenerosSelecionados] = useState<number[]>([]);
  const [idEdicao, setIdEdicao] = useState<number | null>(null);

  const [musicas, setMusicas] = useState<Musica[]>([]);
  const [generos, setGeneros] = useState<GeneroMusical[]>([]);
  const [albuns, setAlbuns] = useState<Album[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);

  const [popupGenero, setPopupGenero] = useState(false);
  const [nomeNovoGenero, setNomeNovoGenero] = useState("");

  const [popupAlbum, setPopupAlbum] = useState(false);
  const [nomeNovoAlbum, setNomeNovoAlbum] = useState("");
  const [artistaNovoAlbum, setArtistaNovoAlbum] = useState("");
  const [dataNovoAlbum, setDataNovoAlbum] = useState("");
  const [capaNovoAlbum, setCapaNovoAlbum] = useState("");

  const [busca, setBusca] = useState("");
  const [anoFiltro, setAnoFiltro] = useState("");
  const [musicaPreview, setMusicaPreview] = useState<Musica | null>(null);

  async function carregarDados() {
    setCarregando(true);
    try {
      const [respostaMusicas, respostaGeneros, respostaAlbuns] = await Promise.all([
        listarMusicas(1, 100),
        listarGeneros(),
        listarAlbuns(),
      ]);
      setMusicas(respostaMusicas.items);
      setGeneros(respostaGeneros);
      setAlbuns(respostaAlbuns);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
      setMensagem({
        tipo: "erro",
        texto: "Não foi possível conectar à MusicBank.WebAPI para carregar as músicas.",
      });
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  const musicasFiltradas = musicas.filter((m) => {
    const termo = busca.toLowerCase();
    const correspondeTexto =
      m.nomeMusica.toLowerCase().includes(termo) ||
      (m.nomeArtista && m.nomeArtista.toLowerCase().includes(termo));
    const correspondeAno =
      anoFiltro === "" || extrairAno(m.dataLancamento) === anoFiltro;
    return correspondeTexto && correspondeAno;
  });

  const anos = [...new Set(musicas.map((m) => extrairAno(m.dataLancamento)))].sort((a, b) =>
    b.localeCompare(a)
  );

  function limparFormulario() {
    setNomeMusica("");
    setNomeArtista("");
    setClipeMusica("");
    setDataLancamento("");
    setDuracao("");
    setImagemCapa("");
    setArquivoImagem(null);
    setModoCapa("url");
    setIdAlbum("");
    setGenerosSelecionados([]);
    setIdEdicao(null);

    const inputArquivo = document.getElementById("arquivo-capa") as HTMLInputElement | null;
    if (inputArquivo) inputArquivo.value = "";
  }

  async function salvarMusica(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensagem(null);

    if (generosSelecionados.length === 0) {
      setMensagem({ tipo: "erro", texto: "Selecione pelo menos um gênero musical." });
      return;
    }

    const dados = new FormData();
    dados.append("NomeMusica", nomeMusica.trim());
    if (nomeArtista.trim()) dados.append("NomeArtista", nomeArtista.trim());
    if (clipeMusica.trim()) dados.append("ClipeMusica", clipeMusica.trim());
    dados.append("DataLancamento", dataLancamento);
    dados.append("Duracao", duracao);

    // MusicaDTO proíbe enviar ArquivoImagem e ImagemCapa juntos
    if (modoCapa === "arquivo" && arquivoImagem) {
      dados.append("ArquivoImagem", arquivoImagem);
    } else if (modoCapa === "url" && imagemCapa.trim()) {
      dados.append("ImagemCapa", imagemCapa.trim());
    }

    if (idAlbum) {
      dados.append("IdAlbum", idAlbum);
    }

    generosSelecionados.forEach((id) => {
      dados.append("IdGeneros", id.toString());
    });

    try {
      setSalvando(true);
      if (idEdicao === null) {
        await cadastrarMusica(dados);
        setMensagem({ tipo: "ok", texto: "Música cadastrada com sucesso!" });
      } else {
        await editarMusica(idEdicao, dados);
        setMensagem({ tipo: "ok", texto: "Música atualizada com sucesso!" });
      }

      const resposta = await listarMusicas(1, 100);
      setMusicas(resposta.items);
      limparFormulario();
    } catch (error: unknown) {
      console.error("Erro ao salvar música:", error);
      const detalhe =
        (error as { response?: { data?: string | { detail?: string; title?: string } } })?.response
          ?.data;
      const textoErro =
        typeof detalhe === "string"
          ? detalhe
          : detalhe?.detail || detalhe?.title || "Não foi possível salvar a música.";
      setMensagem({ tipo: "erro", texto: textoErro });
    } finally {
      setSalvando(false);
    }
  }

  function selecionarMusica(musica: Musica) {
    setIdEdicao(musica.idMusica);
    setNomeMusica(musica.nomeMusica);
    setNomeArtista(musica.nomeArtista || "");
    setClipeMusica(musica.clipeMusica || "");
    setDataLancamento(musica.dataLancamento.substring(0, 10));
    setDuracao(String(musica.duracao));
    setModoCapa("url");
    setImagemCapa(musica.imagemCapa || "");
    setArquivoImagem(null);
    setIdAlbum(musica.album?.idAlbum ? String(musica.album.idAlbum) : musica.idAlbum ? String(musica.idAlbum) : "");
    setGenerosSelecionados(musica.idGeneroMusicals?.map((g) => g.idGeneroMusical) || []);
    setMensagem(null);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function removerMusica(id: number) {
    if (!window.confirm("Deseja realmente excluir esta música?")) return;

    try {
      await excluirMusica(id);
      const resposta = await listarMusicas(1, 100);
      setMusicas(resposta.items);
      if (idEdicao === id) limparFormulario();
      setMensagem({ tipo: "ok", texto: "Música excluída com sucesso!" });
    } catch (error) {
      console.error("Erro ao excluir música:", error);
      setMensagem({ tipo: "erro", texto: "Não foi possível excluir a música." });
    }
  }

  async function salvarGenero(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!nomeNovoGenero.trim()) return;

    try {
      await cadastrarGenero(nomeNovoGenero.trim());
      const resposta = await listarGeneros();
      setGeneros(resposta);
      setNomeNovoGenero("");
      setPopupGenero(false);
      setMensagem({ tipo: "ok", texto: "Gênero musical cadastrado com sucesso!" });
    } catch (error) {
      console.error("Erro ao cadastrar gênero:", error);
      alert("Não foi possível cadastrar o gênero (verifique se já existe).");
    }
  }

  async function salvarAlbum(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!nomeNovoAlbum.trim()) return;

    try {
      const criado = await cadastrarAlbum({
        nomeAlbum: nomeNovoAlbum.trim(),
        nomeArtista: artistaNovoAlbum.trim() || nomeArtista.trim() || null,
        dataLancamento: dataNovoAlbum || null,
        capaAlbum: capaNovoAlbum.trim() || null,
      });
      const lista = await listarAlbuns();
      setAlbuns(lista);
      setIdAlbum(String(criado.idAlbum));
      setNomeNovoAlbum("");
      setArtistaNovoAlbum("");
      setDataNovoAlbum("");
      setCapaNovoAlbum("");
      setPopupAlbum(false);
      setMensagem({ tipo: "ok", texto: "Álbum cadastrado com sucesso!" });
    } catch (error) {
      console.error("Erro ao cadastrar álbum:", error);
      alert("Não foi possível cadastrar o álbum.");
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col lg:flex-row">
      <MenuLateral />

      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#E80E14]">
              CATÁLOGO · CRUD
            </p>
            <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-wide mt-1">
              Músicas e Gêneros
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Cadastre, edite ou remova faixas e gêneros do MusicBank.
            </p>
          </div>

          <MenuUsuario />
        </header>

        {mensagem && (
          <div
            className={`p-3.5 rounded-xl border text-xs font-semibold flex items-center justify-between ${
              mensagem.tipo === "ok"
                ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-300"
                : "bg-red-500/15 border-red-500/40 text-red-300"
            }`}
          >
            <span>{mensagem.texto}</span>
            <button type="button" onClick={() => setMensagem(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Formulário de Cadastro / Edição */}
        <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl uppercase tracking-wide">
              {idEdicao === null ? "Cadastrar Nova Música" : `Editando Música #${idEdicao}`}
            </h2>
            {idEdicao !== null && (
              <button
                type="button"
                onClick={limparFormulario}
                className="text-xs font-bold uppercase text-neutral-400 hover:text-white cursor-pointer"
              >
                Cancelar edição
              </button>
            )}
          </div>

          <form onSubmit={salvarMusica} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-4">
              <div>
                <label htmlFor="nomeMusica" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                  Nome da música *
                </label>
                <input
                  id="nomeMusica"
                  type="text"
                  maxLength={50}
                  required
                  placeholder="Ex.: O Rap é Compromisso"
                  value={nomeMusica}
                  onChange={(e) => setNomeMusica(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <div>
                <label htmlFor="nomeArtista" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                  Artista / MC
                </label>
                <input
                  id="nomeArtista"
                  type="text"
                  maxLength={100}
                  placeholder="Ex.: Sabotage"
                  value={nomeArtista}
                  onChange={(e) => setNomeArtista(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="dataLancamento" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                    Lançamento *
                  </label>
                  <input
                    id="dataLancamento"
                    type="date"
                    required
                    value={dataLancamento}
                    onChange={(e) => setDataLancamento(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                  />
                </div>

                <div>
                  <label htmlFor="duracao" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                    Duração (seg) *{" "}
                    {Number(duracao) > 0 && (
                      <span className="text-[#E80E14] font-mono">
                        ({formatarDuracao(Number(duracao))})
                      </span>
                    )}
                  </label>
                  <input
                    id="duracao"
                    type="number"
                    min={1}
                    required
                    placeholder="Ex.: 245"
                    value={duracao}
                    onChange={(e) => setDuracao(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="clipeMusica" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                  Link do Clipe (YouTube ou URL)
                </label>
                <input
                  id="clipeMusica"
                  type="url"
                  placeholder="https://youtu.be/..."
                  value={clipeMusica}
                  onChange={(e) => setClipeMusica(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>
            </div>

            <div className="space-y-4">
              {/* Toggle URL vs Arquivo (MusicaDTO exige um ou outro) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase text-neutral-300">
                    Imagem de Capa
                  </label>
                  <div className="inline-flex rounded-full bg-[#161616] p-0.5 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setModoCapa("url")}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase cursor-pointer ${
                        modoCapa === "url" ? "bg-[#E80E14] text-white" : "text-neutral-400"
                      }`}
                    >
                      URL
                    </button>
                    <button
                      type="button"
                      onClick={() => setModoCapa("arquivo")}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase cursor-pointer ${
                        modoCapa === "arquivo" ? "bg-[#E80E14] text-white" : "text-neutral-400"
                      }`}
                    >
                      Upload
                    </button>
                  </div>
                </div>

                {modoCapa === "url" ? (
                  <input
                    type="url"
                    placeholder="https://.../capa.jpg"
                    value={imagemCapa}
                    onChange={(e) => setImagemCapa(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                  />
                ) : (
                  <label
                    htmlFor="arquivo-capa"
                    className="flex items-center gap-2.5 h-11 px-4 rounded-xl bg-[#141414] border border-dashed border-white/25 hover:border-[#E80E14] text-xs text-neutral-300 cursor-pointer"
                  >
                    <Upload className="w-4 h-4 text-[#E80E14] shrink-0" />
                    <span className="truncate">
                      {arquivoImagem ? arquivoImagem.name : "Selecionar arquivo de imagem (Cloudinary)"}
                    </span>
                    <input
                      id="arquivo-capa"
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => setArquivoImagem(e.target.files?.[0] || null)}
                    />
                  </label>
                )}
              </div>

              {/* Seleção de álbum */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="select-album" className="text-xs font-bold uppercase text-neutral-300">
                    Álbum (opcional)
                  </label>
                  <button
                    type="button"
                    onClick={() => setPopupAlbum(true)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#E80E14] hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Novo álbum</span>
                  </button>
                </div>

                <select
                  id="select-album"
                  value={idAlbum}
                  onChange={(e) => setIdAlbum(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                >
                  <option value="">Sem álbum vinculado</option>
                  {albuns.map((a) => (
                    <option key={a.idAlbum} value={a.idAlbum}>
                      {a.nomeAlbum}
                      {a.nomeArtista ? ` — ${a.nomeArtista}` : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* Seleção de gêneros */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label htmlFor="select-genero" className="text-xs font-bold uppercase text-neutral-300">
                    Gêneros Musicais *
                  </label>
                  <button
                    type="button"
                    onClick={() => setPopupGenero(true)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#E80E14] hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Novo gênero</span>
                  </button>
                </div>

                <select
                  id="select-genero"
                  value=""
                  onChange={(e) => {
                    const id = Number(e.target.value);
                    if (id && !generosSelecionados.includes(id)) {
                      setGenerosSelecionados((prev) => [...prev, id]);
                    }
                  }}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                >
                  <option value="" disabled>
                    Selecione um ou mais gêneros
                  </option>
                  {generos.map((g) => (
                    <option key={g.idGeneroMusical} value={g.idGeneroMusical}>
                      {nomeDoGenero(g)}
                    </option>
                  ))}
                </select>

                <div className="flex flex-wrap gap-2 mt-2.5">
                  {generosSelecionados.map((id) => {
                    const g = generos.find((item) => item.idGeneroMusical === id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() =>
                          setGenerosSelecionados((prev) => prev.filter((item) => item !== id))
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E80E14] text-white text-xs font-bold uppercase cursor-pointer"
                      >
                        <span>{g ? nomeDoGenero(g) : `#${id}`}</span>
                        <X className="w-3 h-3" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={limparFormulario}
                  className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-neutral-300 cursor-pointer"
                >
                  Limpar
                </button>
                <button
                  type="submit"
                  disabled={salvando}
                  className="px-6 py-2.5 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  {salvando ? "Salvando..." : idEdicao === null ? "Salvar Música" : "Atualizar Música"}
                </button>
              </div>
            </div>
          </form>
        </section>

        {/* Tabela de Músicas Cadastradas */}
        <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl uppercase tracking-wide">
              Músicas Cadastradas ({musicasFiltradas.length})
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3 pointer-events-none" />
                <input
                  type="search"
                  placeholder="Buscar música ou artista"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="h-10 pl-9 pr-3.5 rounded-full bg-[#141414] border border-white/15 text-xs text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <select
                value={anoFiltro}
                onChange={(e) => setAnoFiltro(e.target.value)}
                aria-label="Filtrar por ano"
                className="h-10 px-4 rounded-full bg-[#141414] border border-white/15 text-xs text-white focus:outline-none focus:border-[#E80E14]"
              >
                <option value="">Todos os anos</option>
                {anos.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {carregando ? (
            <p className="text-sm text-neutral-400">Carregando músicas...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                    <th className="py-3 pr-4">Música</th>
                    <th className="py-3 px-4">Artista</th>
                    <th className="py-3 px-4">Álbum</th>
                    <th className="py-3 px-4">Lançamento</th>
                    <th className="py-3 px-4">Gênero(s)</th>
                    <th className="py-3 px-4">Duração</th>
                    <th className="py-3 pl-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {musicasFiltradas.map((m) => (
                    <tr key={m.idMusica} className="hover:bg-white/[0.03]">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3">
                          {m.imagemCapa ? (
                            <img
                              src={m.imagemCapa}
                              alt={m.nomeMusica}
                              className="w-10 h-10 rounded object-cover shrink-0 bg-black"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded bg-[#181818] flex items-center justify-center shrink-0">
                              <Disc3 className="w-4 h-4 text-neutral-500" />
                            </div>
                          )}
                          <Link
                            to={`/detalhes/${m.idMusica}`}
                            className="font-bold text-white hover:text-[#E80E14] transition-colors"
                          >
                            {m.nomeMusica}
                          </Link>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-neutral-300">{m.nomeArtista || "-"}</td>
                      <td className="py-3 px-4 text-xs text-neutral-300">
                        {m.album?.idAlbum || m.idAlbum ? (
                          <Link
                            to={`/album/${m.album?.idAlbum ?? m.idAlbum}`}
                            className="text-[#E80E14] hover:text-white font-semibold transition-colors"
                          >
                            {m.album?.nomeAlbum || `Álbum #${m.idAlbum}`}
                          </Link>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-neutral-400">
                        {formatarData(m.dataLancamento)}
                      </td>
                      <td className="py-3 px-4 text-xs text-neutral-300">
                        {m.idGeneroMusicals?.map(nomeDoGenero).join(", ") || "-"}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs text-neutral-300">
                        {formatarDuracao(m.duracao)}
                      </td>
                      <td className="py-3 pl-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="Assistir Clipe"
                            onClick={() => setMusicaPreview(m)}
                            className="p-2 rounded-lg bg-white/5 hover:bg-[#E80E14] text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </button>
                          <button
                            type="button"
                            title="Editar"
                            onClick={() => selecionarMusica(m)}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Excluir"
                            onClick={() => removerMusica(m.idMusica)}
                            className="p-2 rounded-lg bg-white/5 hover:bg-red-600 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {musicasFiltradas.length === 0 && (
                <p className="text-center text-sm text-neutral-500 py-8">
                  Nenhuma música encontrada.
                </p>
              )}
            </div>
          )}
        </section>
      </main>

      {/* Modal de novo gênero */}
      {popupGenero && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setPopupGenero(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#111111] border border-white/15 p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl uppercase">Cadastrar Gênero Musical</h3>
            <form onSubmit={salvarGenero} className="space-y-4">
              <div>
                <label htmlFor="novo-genero" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                  Nome do gênero
                </label>
                <input
                  id="novo-genero"
                  type="text"
                  maxLength={50}
                  required
                  placeholder="Ex.: Trap, Boom Bap, Drill..."
                  value={nomeNovoGenero}
                  onChange={(e) => setNomeNovoGenero(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#181818] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPopupGenero(false);
                    setNomeNovoGenero("");
                  }}
                  className="px-4 py-2 rounded-full bg-white/5 text-xs font-bold uppercase text-neutral-300 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#E80E14] text-xs font-bold uppercase text-white cursor-pointer"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal de novo álbum */}
      {popupAlbum && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setPopupAlbum(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-[#111111] border border-white/15 p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-2xl uppercase">Cadastrar Álbum</h3>
            <form onSubmit={salvarAlbum} className="space-y-4">
              <div>
                <label htmlFor="novo-album-nome" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                  Nome do álbum *
                </label>
                <input
                  id="novo-album-nome"
                  type="text"
                  maxLength={100}
                  required
                  placeholder="Ex.: Máquina do Tempo"
                  value={nomeNovoAlbum}
                  onChange={(e) => setNomeNovoAlbum(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#181818] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <div>
                <label htmlFor="novo-album-artista" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                  Artista
                </label>
                <input
                  id="novo-album-artista"
                  type="text"
                  maxLength={100}
                  placeholder="Ex.: Matuê"
                  value={artistaNovoAlbum}
                  onChange={(e) => setArtistaNovoAlbum(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#181818] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <div>
                <label htmlFor="novo-album-data" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                  Data de lançamento
                </label>
                <input
                  id="novo-album-data"
                  type="date"
                  value={dataNovoAlbum}
                  onChange={(e) => setDataNovoAlbum(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#181818] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <div>
                <label htmlFor="novo-album-capa" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                  URL da capa do álbum
                </label>
                <input
                  id="novo-album-capa"
                  type="url"
                  placeholder="https://.../capa-album.jpg"
                  value={capaNovoAlbum}
                  onChange={(e) => setCapaNovoAlbum(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-[#181818] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPopupAlbum(false);
                    setNomeNovoAlbum("");
                    setArtistaNovoAlbum("");
                    setDataNovoAlbum("");
                    setCapaNovoAlbum("");
                  }}
                  className="px-4 py-2 rounded-full bg-white/5 text-xs font-bold uppercase text-neutral-300 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-[#E80E14] text-xs font-bold uppercase text-white cursor-pointer"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {musicaPreview && (
        <ClipeModal musica={musicaPreview} onClose={() => setMusicaPreview(null)} />
      )}
    </div>
  );
}

export default Musicas;
