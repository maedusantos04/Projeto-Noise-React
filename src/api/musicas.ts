import type { Musica, RespostaMusicas } from "../types/musica";
import { api } from "./api";

export async function listarMusicas(
  pagina: number = 1,
  tamanhoPagina: number = 100,
  busca: string = ""
): Promise<RespostaMusicas> {
  const resposta = await api.get<RespostaMusicas>("Musica", {
    params: {
      pagina,
      tamanhoPagina,
      busca: busca || undefined,
    },
  });

  return resposta.data;
}

export async function buscarMusicaPorId(id: number): Promise<Musica> {
  const resposta = await api.get<Musica>(`Musica/${id}`);
  return resposta.data;
}

export async function cadastrarMusica(dados: FormData): Promise<Musica> {
  const resposta = await api.post<Musica>("Musica", dados);
  return resposta.data;
}

export async function editarMusica(id: number, dados: FormData): Promise<void> {
  await api.put(`Musica/${id}`, dados);
}

export async function excluirMusica(id: number): Promise<void> {
  await api.delete(`Musica/${id}`);
}
