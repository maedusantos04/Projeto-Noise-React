import type { GeneroMusical } from "../types/genero";
import { api } from "./api";

export async function listarGeneros(): Promise<GeneroMusical[]> {
  const resposta = await api.get<GeneroMusical[]>("GeneroMusical");
  return resposta.data;
}

export async function cadastrarGenero(generoMusical: string): Promise<GeneroMusical> {
  const resposta = await api.post<GeneroMusical>("GeneroMusical", { generoMusical });
  return resposta.data;
}

export async function excluirGenero(id: number): Promise<void> {
  await api.delete(`GeneroMusical/${id}`);
}
