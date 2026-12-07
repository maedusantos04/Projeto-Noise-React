import type { Album } from "./album";
import type { GeneroMusical } from "./genero";

export interface Musica {
  idMusica: number;
  nomeMusica: string;
  clipeMusica: string | null;
  nomeArtista: string | null;
  dataLancamento: string;
  duracao: number;
  imagemCapa: string | null;
  idAlbum?: number | null;
  album?: Album | null;
  idGeneroMusicals: GeneroMusical[];
}

export interface RespostaMusicas {
  items: Musica[];
  total: number;
  pagina: number;
  tamanhoPagina: number;
}
