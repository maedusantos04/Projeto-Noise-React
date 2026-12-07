import type { Musica } from "./musica";

export interface Album {
  idAlbum: number;
  nomeAlbum: string;
  nomeArtista: string | null;
  dataLancamento: string | null;
  capaAlbum: string | null;
  totalMusicas?: number;
}

export interface AlbumDetalhado extends Album {
  musicas: Musica[];
}
