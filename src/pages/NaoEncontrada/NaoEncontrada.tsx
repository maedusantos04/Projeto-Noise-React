import { Link } from "react-router-dom";
import { StarburstLogo } from "../../components/StarburstLogo";

function NaoEncontrada() {
  return (
    <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-6 text-center">
      <StarburstLogo className="w-16 h-10 text-[#E80E14] mb-6" />
      <p className="font-mono text-xs uppercase tracking-widest text-[#E80E14]">ERRO 404</p>
      <h1 className="font-display text-6xl sm:text-8xl uppercase mt-2">PÁGINA NÃO ENCONTRADA</h1>
      <p className="text-sm text-neutral-400 mt-3 max-w-md">
        O endereço acessado não existe ou foi movido dentro do NOISE MusicBank.
      </p>
      <Link
        to="/home"
        className="mt-7 px-7 py-3 rounded-full bg-[#E80E14] hover:bg-[#ff1d23] text-white text-xs font-bold uppercase tracking-wider transition-colors"
      >
        Voltar para o Início
      </Link>
    </main>
  );
}

export default NaoEncontrada;
