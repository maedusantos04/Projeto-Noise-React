import type { RespostaLogin } from "../types/auth";
import type { Usuario } from "../types/usuario";

const CHAVE_TOKEN = "noise_token";
const CHAVE_USUARIO = "noise_usuario";
const CHAVE_EXPIRACAO = "noise_expiracaoUtc";

export function salvarSessao(dados: RespostaLogin) {
  sessionStorage.setItem(CHAVE_TOKEN, dados.token);
  sessionStorage.setItem(CHAVE_USUARIO, JSON.stringify(dados.usuario));
  sessionStorage.setItem(CHAVE_EXPIRACAO, dados.expiracaoUtc);
  window.dispatchEvent(new Event("usuarioAtualizado"));
}

export function obterToken(): string | null {
  return sessionStorage.getItem(CHAVE_TOKEN);
}

export function obterUsuario(): Usuario | null {
  const usuario = sessionStorage.getItem(CHAVE_USUARIO);
  if (!usuario) return null;
  try {
    return JSON.parse(usuario) as Usuario;
  } catch {
    return null;
  }
}

export function encerrarSessao() {
  sessionStorage.removeItem(CHAVE_TOKEN);
  sessionStorage.removeItem(CHAVE_USUARIO);
  sessionStorage.removeItem(CHAVE_EXPIRACAO);
  window.dispatchEvent(new Event("usuarioAtualizado"));
}

export function sessaoValida(): boolean {
  const token = obterToken();
  const expiracaoUtc = sessionStorage.getItem(CHAVE_EXPIRACAO);

  if (!token || !expiracaoUtc) {
    return false;
  }

  return new Date(expiracaoUtc).getTime() > Date.now();
}
