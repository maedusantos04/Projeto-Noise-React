import type { Album, AlbumDetalhado } from "../types/album";
import { api } from "./api";

export interface SalvarAlbumPayload {
  nomeAlbum: string;
  nomeArtista?: string | null;
  dataLancamento?: string | null;
  capaAlbum?: string | null;
}

export async function listarAlbuns(): Promise<Album[]> {
  const resposta = await api.get<Album[]>("Album");
  return resposta.data;
}

export async function buscarAlbumPorId(id: number): Promise<AlbumDetalhado> {
  const resposta = await api.get<AlbumDetalhado>(`Album/${id}`);
  return resposta.data;
}

export async function cadastrarAlbum(dados: SalvarAlbumPayload): Promise<Album> {
  const resposta = await api.post<Album>("Album", dados);
  return resposta.data;
}

export async function editarAlbum(id: number, dados: SalvarAlbumPayload): Promise<void> {
  await api.put(`Album/${id}`, dados);
}

export async function excluirAlbum(id: number): Promise<void> {
  await api.delete(`Album/${id}`);
}
