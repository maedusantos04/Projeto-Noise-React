import { useEffect, useState, type FormEvent } from "react";
import { Save, Shield } from "lucide-react";
import { buscarUsuarioPorId, editarUsuario } from "../../api/usuarios";
import MenuLateral from "../../components/MenuLateral";
import MenuUsuario from "../../components/MenuUsuario";
import { obterUsuario } from "../../services/sessaoService";

function Perfil() {
  const usuarioLogado = obterUsuario();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [feedback, setFeedback] = useState<{ tipo: "ok" | "erro"; texto: string } | null>(null);

  useEffect(() => {
    async function carregarPerfil() {
      if (!usuarioLogado) {
        setCarregando(false);
        return;
      }

      try {
        const usuario = await buscarUsuarioPorId(usuarioLogado.idUsuario);
        setNome(usuario.nome);
        setEmail(usuario.email);
      } catch (error) {
        console.error("Erro ao carregar perfil:", error);
        setNome(usuarioLogado.nome);
        setEmail(usuarioLogado.email);
      } finally {
        setCarregando(false);
      }
    }

    carregarPerfil();
  }, [usuarioLogado?.idUsuario]);

  async function salvarPerfil(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    if (!usuarioLogado || salvando) return;
    setFeedback(null);

    try {
      setSalvando(true);
      await editarUsuario(usuarioLogado.idUsuario, {
        nome: nome.trim(),
        email: email.trim(),
        ...(senha ? { senha } : {}),
      });

      const usuarioAtualizado = await buscarUsuarioPorId(usuarioLogado.idUsuario);
      setNome(usuarioAtualizado.nome);
      setEmail(usuarioAtualizado.email);
      setSenha("");

      const sessaoAtualizada = {
        ...usuarioLogado,
        nome: usuarioAtualizado.nome,
        email: usuarioAtualizado.email,
      };
      sessionStorage.setItem("noise_usuario", JSON.stringify(sessaoAtualizada));
      window.dispatchEvent(new Event("usuarioAtualizado"));

      setFeedback({ tipo: "ok", texto: "Perfil atualizado com sucesso!" });
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
      setFeedback({ tipo: "erro", texto: "Não foi possível atualizar o perfil." });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col lg:flex-row">
      <MenuLateral />

      <main className="flex-1 min-w-0 p-5 sm:p-8 lg:p-10 space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#E80E14]">
              CONTA
            </p>
            <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-wide mt-1">
              Meu Perfil
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 mt-1">
              Atualize seu nome, e-mail ou senha de acesso.
            </p>
          </div>

          <MenuUsuario />
        </header>

        {carregando ? (
          <p className="text-sm text-neutral-400">Carregando perfil...</p>
        ) : (
          <div className="max-w-2xl grid grid-cols-1 gap-6">
            <div className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-[#E80E14] text-white flex items-center justify-center font-display text-3xl shrink-0">
                {(nome || usuarioLogado?.nome || "N").charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">{nome || usuarioLogado?.nome}</h2>
                <p className="text-xs text-neutral-400">{email || usuarioLogado?.email}</p>
                <span className="inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[11px] font-bold uppercase text-neutral-200">
                  <Shield className="w-3 h-3 text-[#E80E14]" />
                  {usuarioLogado?.tipoUsuario}
                </span>
              </div>
            </div>

            <section className="rounded-2xl bg-[#0D0D0D] border border-white/10 p-6 space-y-5">
              <h2 className="font-display text-2xl uppercase tracking-wide">Dados Pessoais</h2>

              {feedback && (
                <div
                  className={`p-3 rounded-xl border text-xs font-semibold ${
                    feedback.tipo === "ok"
                      ? "bg-emerald-500/10 border-emerald-500/35 text-emerald-300"
                      : "bg-red-500/15 border-red-500/40 text-red-300"
                  }`}
                >
                  {feedback.texto}
                </div>
              )}

              <form onSubmit={salvarPerfil} className="space-y-4">
                <div>
                  <label htmlFor="perfil-nome" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                    Nome completo
                  </label>
                  <input
                    id="perfil-nome"
                    type="text"
                    required
                    maxLength={100}
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                  />
                </div>

                <div>
                  <label htmlFor="perfil-email" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                    E-mail
                  </label>
                  <input
                    id="perfil-email"
                    type="email"
                    required
                    maxLength={50}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                  />
                </div>

                <div>
                  <label htmlFor="perfil-senha" className="block text-xs font-bold uppercase text-neutral-300 mb-1.5">
                    Nova senha (opcional)
                  </label>
                  <input
                    id="perfil-senha"
                    type="password"
                    minLength={6}
                    placeholder="Deixe em branco para manter a senha atual"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl bg-[#141414] border border-white/15 text-sm text-white focus:outline-none focus:border-[#E80E14]"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    disabled={salvando}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] disabled:opacity-50 text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>{salvando ? "Salvando..." : "Salvar Alterações"}</span>
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

export default Perfil;
