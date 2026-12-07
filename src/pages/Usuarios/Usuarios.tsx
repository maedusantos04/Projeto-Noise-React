import { useEffect, useState, type FormEvent } from "react";
import { Pencil, Search, Trash2, X } from "lucide-react";
import {
  cadastrarUsuario,
  editarUsuario,
  excluirUsuario,
  listarUsuarios,
} from "../../api/usuarios";
import MenuLateral from "../../components/MenuLateral";
import MenuUsuario from "../../components/MenuUsuario";
import type { Usuario } from "../../types/usuario";

function Usuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);

  const [busca, setBusca] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [idEdicao, setIdEdicao] = useState<number | null>(null);

  async function carregarUsuarios() {
    setCarregando(true);
    try {
      const resposta = await listarUsuarios();
      setUsuarios(resposta);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
      setMensagem({ tipo: "erro", texto: "Não foi possível carregar os usuários." });
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarUsuarios();
  }, []);

  const usuariosFiltrados = usuarios.filter((u) => {
    const termo = busca.toLowerCase();
    const correspondeBusca =
      u.nome.toLowerCase().includes(termo) || u.email.toLowerCase().includes(termo);
    const correspondeTipo = filtroTipo === "" || u.tipoUsuario === filtroTipo;
    const correspondeStatus = filtroStatus === "" || String(u.ativo) === filtroStatus;
    return correspondeBusca && correspondeTipo && correspondeStatus;
  });

  function limparFormulario() {
    setNome("");
    setEmail("");
    setSenha("");
    setIdEdicao(null);
  }

  async function salvarUsuario(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (salvando) return;
    setMensagem(null);

    try {
      setSalvando(true);
      if (idEdicao === null) {
        await cadastrarUsuario({ nome: nome.trim(), email: email.trim(), senha });
        setMensagem({ tipo: "ok", texto: "Usuário cadastrado com sucesso!" });
      } else {
        await editarUsuario(idEdicao, {
          nome: nome.trim(),
          email: email.trim(),
          ...(senha ? { senha } : {}),
        });
        setMensagem({ tipo: "ok", texto: "Usuário atualizado com sucesso!" });
      }
      limparFormulario();
      await carregarUsuarios();
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
      setMensagem({ tipo: "erro", texto: "Não foi possível salvar o usuário." });
    } finally {
      setSalvando(false);
    }
  }

  function selecionarUsuario(usuario: Usuario) {
    setIdEdicao(usuario.idUsuario);
    setNome(usuario.nome);
    setEmail(usuario.email);
    setSenha("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function removerUsuario(id: number) {
    if (!window.confirm("Deseja desativar/excluir este usuário?")) return;

    try {
      await excluirUsuario(id);
      if (idEdicao === id) limparFormulario();
      await carregarUsuarios();
      setMensagem({ tipo: "ok", texto: "Usuário desativado com sucesso!" });
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);
      setMensagem({ tipo: "erro", texto: "Não foi possível excluir o usuário." });
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col lg:flex-row">
      <MenuLateral />

      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#E80E14]">
              ADMINISTRAÇÃO
            </p>
            <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-wide mt-1">
              Usuários
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Gerencie os usuários cadastrados no sistema MusicBank.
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

        {/* Formulário de Usuário */}
        <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl uppercase tracking-wide">
              {idEdicao === null ? "Cadastrar Usuário" : `Editando Usuário #${idEdicao}`}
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

          <form onSubmit={salvarUsuario} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <label htmlFor="usr-nome" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                Nome *
              </label>
              <input
                id="usr-nome"
                type="text"
                required
                maxLength={100}
                placeholder="Nome completo"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
              />
            </div>

            <div>
              <label htmlFor="usr-email" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                E-mail *
              </label>
              <input
                id="usr-email"
                type="email"
                required
                maxLength={50}
                placeholder="email@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
              />
            </div>

            <div>
              <label htmlFor="usr-senha" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                Senha {idEdicao === null ? "*" : "(opcional)"}
              </label>
              <input
                id="usr-senha"
                type="password"
                required={idEdicao === null}
                minLength={6}
                placeholder={idEdicao === null ? "Mínimo 6 caracteres" : "Manter atual"}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
              />
            </div>

            <div className="md:col-span-3 flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={limparFormulario}
                className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold uppercase text-neutral-300 cursor-pointer"
              >
                Limpar
              </button>
              <button
                type="submit"
                disabled={salvando}
                className="px-6 py-2.5 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                {salvando ? "Salvando..." : "Salvar Usuário"}
              </button>
            </div>
          </form>
        </section>

        {/* Tabela de Usuários */}
        <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl uppercase tracking-wide">
              Usuários Cadastrados ({usuariosFiltrados.length})
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3 pointer-events-none" />
                <input
                  type="search"
                  placeholder="Buscar nome ou e-mail"
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="h-10 pl-9 pr-3.5 rounded-full bg-[#141414] border border-white/15 text-xs text-white focus:outline-none focus:border-[#E80E14]"
                />
              </div>

              <select
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
                aria-label="Filtrar por tipo"
                className="h-10 px-4 rounded-full bg-[#141414] border border-white/15 text-xs text-white"
              >
                <option value="">Todos os tipos</option>
                <option value="Admin">Administrador</option>
                <option value="Usuario">Usuário</option>
              </select>

              <select
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
                aria-label="Filtrar por status"
                className="h-10 px-4 rounded-full bg-[#141414] border border-white/15 text-xs text-white"
              >
                <option value="">Todos os status</option>
                <option value="true">Ativo</option>
                <option value="false">Inativo</option>
              </select>
            </div>
          </div>

          {carregando ? (
            <p className="text-sm text-neutral-400">Carregando usuários...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                    <th className="py-3 pr-4">Nome</th>
                    <th className="py-3 px-4">E-mail</th>
                    <th className="py-3 px-4">Tipo</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 pl-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-sm">
                  {usuariosFiltrados.map((u) => (
                    <tr key={u.idUsuario} className="hover:bg-white/[0.03]">
                      <td className="py-3 pr-4 font-bold text-white">{u.nome}</td>
                      <td className="py-3 px-4 text-neutral-300">{u.email}</td>
                      <td className="py-3 px-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-bold uppercase text-neutral-200">
                          {u.tipoUsuario === "Admin" ? "Administrador" : "Usuário"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                            u.ativo
                              ? "bg-emerald-500/15 text-emerald-300"
                              : "bg-red-500/15 text-red-300"
                          }`}
                        >
                          {u.ativo ? "Ativo" : "Inativo"}
                        </span>
                      </td>
                      <td className="py-3 pl-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            title="Editar"
                            onClick={() => selecionarUsuario(u)}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            title="Desativar"
                            onClick={() => removerUsuario(u.idUsuario)}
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
              {usuariosFiltrados.length === 0 && (
                <p className="text-center text-sm text-neutral-500 py-8">
                  Nenhum usuário encontrado.
                </p>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Usuarios;
