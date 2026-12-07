import { useState, type FormEvent } from "react";
import { ArrowLeft, Lock, Mail, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { fazerLogin } from "../../api/autenticacao";
import { cadastrarUsuario } from "../../api/usuarios";
import rapperHalftone from "../../assets/rapper_halftone.jpg";
import { StarburstLogo } from "../../components/StarburstLogo";
import { salvarSessao } from "../../services/sessaoService";

function Login() {
  const navigate = useNavigate();

  const [modo, setModo] = useState<"login" | "cadastro">("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("ana@email.com");
  const [senha, setSenha] = useState("admin123");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function gerenciarSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      if (modo === "cadastro") {
        await cadastrarUsuario({
          nome: nome.trim(),
          email: email.trim(),
          senha,
        });
      }

      const resposta = await fazerLogin(email.trim(), senha);
      salvarSessao(resposta);
      navigate("/home", { replace: true });
    } catch (err: unknown) {
      console.error("Erro na autenticação:", err);
      const axiosErr = err as {
        code?: string;
        response?: { data?: string | { message?: string } };
      };
      const mensagemApi = axiosErr?.response?.data;
      if (axiosErr?.code === "ECONNABORTED") {
        setErro(
          "A API demorou para responder. Verifique se a MusicBank.WebAPI no Visual Studio não está pausada em um breakpoint."
        );
      } else if (typeof mensagemApi === "string" && mensagemApi.trim()) {
        setErro(mensagemApi);
      } else {
        setErro(
          modo === "login"
            ? "E-mail ou senha inválidos, ou a MusicBank.WebAPI está offline."
            : "Não foi possível criar a conta. Verifique os dados (mínimo 6 caracteres na senha)."
        );
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#050505] text-white grid grid-cols-1 lg:grid-cols-12">
      {/* Lado Esquerdo: Identidade visual NOISE + Arte halftone */}
      <section
        className="hidden lg:flex lg:col-span-6 relative overflow-hidden flex-col justify-between p-12"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, #FF151C 0%, #DF0A10 45%, #8C0104 100%)",
        }}
      >
        <div className="relative z-10 flex items-center justify-between">
          <Link to="/home" className="inline-flex items-center gap-3 text-white">
            <StarburstLogo className="w-12 h-8" />
            <span className="font-display text-3xl tracking-wider">NOISE</span>
          </Link>

          <Link
            to="/home"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/30 hover:bg-black/60 border border-white/35 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Catálogo</span>
          </Link>
        </div>

        <div className="relative z-10 my-auto py-8 flex items-center justify-center">
          <div className="w-72 xl:w-80 aspect-[4/4.3] rounded-2xl overflow-hidden bg-white border-4 border-black shadow-[14px_14px_0px_#050505]">
            <img
              src={rapperHalftone}
              alt="NOISE Art"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        <div className="relative z-10">
          <p className="font-display text-5xl xl:text-6xl uppercase leading-none text-black">
            SOUND OF THE STREETS
          </p>
          <p className="text-sm text-white/90 mt-2 max-w-md font-medium">
            Gerencie suas faixas, descubra novos artistas e acompanhe clipes direto na plataforma MusicBank.
          </p>
        </div>
      </section>

      {/* Lado Direito: Formulário de Login / Cadastro */}
      <section className="lg:col-span-6 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">
          <div className="flex items-center justify-between lg:hidden">
            <Link to="/home" className="inline-flex items-center gap-2.5 text-white">
              <StarburstLogo className="w-10 h-7 text-[#E80E14]" />
              <span className="font-display text-2xl tracking-wider">NOISE</span>
            </Link>

            <Link
              to="/home"
              className="text-xs font-bold uppercase tracking-wider text-neutral-400 hover:text-white"
            >
              ← Voltar
            </Link>
          </div>

          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#E80E14]">
              MUSICBANK · ACESSO
            </p>
            <h1 className="font-display text-4xl sm:text-5xl uppercase tracking-wide mt-1">
              {modo === "login" ? "ENTRAR NO NOISE" : "CRIAR CONTA"}
            </h1>
            <p className="text-sm text-neutral-400 mt-2">
              {modo === "login"
                ? "Entre com sua conta para cadastrar músicas, gêneros e gerenciar seu perfil."
                : "Cadastre-se gratuitamente para acessar o catálogo e gerenciar músicas."}
            </p>
          </div>

          {/* Alternância Entrar / Criar Conta */}
          <div className="grid grid-cols-2 p-1 rounded-full bg-[#111111] border border-white/10">
            <button
              type="button"
              onClick={() => {
                setModo("login");
                setErro("");
              }}
              className={`py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                modo === "login" ? "bg-[#E80E14] text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              Entrar
            </button>
            <button
              type="button"
              onClick={() => {
                setModo("cadastro");
                setErro("");
                if (email === "ana@email.com") {
                  setEmail("");
                  setSenha("");
                }
              }}
              className={`py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                modo === "cadastro" ? "bg-[#E80E14] text-white" : "text-neutral-400 hover:text-white"
              }`}
            >
              Criar Conta
            </button>
          </div>

          <form onSubmit={gerenciarSubmit} className="space-y-4">
            {modo === "cadastro" && (
              <div>
                <label htmlFor="nome" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Nome completo
                </label>
                <div className="relative flex items-center">
                  <User className="w-4 h-4 text-neutral-500 absolute left-3.5 pointer-events-none" />
                  <input
                    id="nome"
                    type="text"
                    required
                    placeholder="Seu nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#111111] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E80E14]"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                E-mail
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="exemplo@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#111111] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E80E14]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="senha" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Senha
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 pointer-events-none" />
                <input
                  id="senha"
                  type="password"
                  required
                  minLength={6}
                  placeholder="Digite sua senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-[#111111] border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-[#E80E14]"
                />
              </div>
            </div>

            {erro && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/40 text-xs font-semibold text-red-300">
                {erro}
              </div>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="w-full h-12 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] disabled:opacity-60 text-white text-xs font-bold uppercase tracking-widest transition-colors cursor-pointer"
            >
              {carregando
                ? "Processando..."
                : modo === "login"
                ? "Entrar no NOISE"
                : "Criar Conta e Entrar"}
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-neutral-500">
            <span>Admin padrão do SQL: ana@email.com / admin123</span>
            <Link to="/home" className="text-neutral-300 hover:text-white font-semibold">
              Explorar catálogo →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
