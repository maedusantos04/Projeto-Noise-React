import capaBrutalist from "../assets/covers/album_brutalist_drop_1796405966800.jpg";
import capaFavela from "../assets/covers/album_favela_concrete_1796405966868.jpg";
import capaLowrider from "../assets/covers/album_lowrider_night_1796405968096.jpg";
import capaStudio from "../assets/covers/album_studio_mic_1796405967360.jpg";
import capaSubway from "../assets/covers/album_subway_cypher_1796405968349.jpg";
import type { GeneroMusical } from "../types/genero";
import type { Musica } from "../types/musica";

export const DEMO_GENEROS: GeneroMusical[] = [
  { idGeneroMusical: 1, generoMusical1: "Rap" },
  { idGeneroMusical: 2, generoMusical1: "Trap" },
  { idGeneroMusical: 3, generoMusical1: "Drill" },
  { idGeneroMusical: 4, generoMusical1: "Underground" },
];

export const DEMO_MUSICAS: Musica[] = [
  {
    idMusica: 1,
    nomeMusica: "Nego Drama",
    nomeArtista: "Racionais MC's",
    clipeMusica: "https://www.youtube.com/watch?v=u4k22b_F0zY",
    dataLancamento: "2002-10-20",
    duracao: 412,
    imagemCapa: capaFavela,
    idGeneroMusicals: [
      { idGeneroMusical: 1, generoMusical1: "Rap" },
      { idGeneroMusical: 4, generoMusical1: "Underground" },
    ],
  },
  {
    idMusica: 2,
    nomeMusica: "Máquina do Tempo",
    nomeArtista: "Matuê",
    clipeMusica: "https://www.youtube.com/watch?v=ZPcG9PCfagM",
    dataLancamento: "2020-09-10",
    duracao: 245,
    imagemCapa: capaBrutalist,
    idGeneroMusicals: [{ idGeneroMusical: 2, generoMusical1: "Trap" }],
  },
  {
    idMusica: 3,
    nomeMusica: "O Rap é Compromisso",
    nomeArtista: "Sabotage",
    clipeMusica: "https://www.youtube.com/watch?v=06iL3m-g440",
    dataLancamento: "2001-05-01",
    duracao: 258,
    imagemCapa: capaStudio,
    idGeneroMusicals: [
      { idGeneroMusical: 1, generoMusical1: "Rap" },
      { idGeneroMusical: 4, generoMusical1: "Underground" },
    ],
  },
  {
    idMusica: 4,
    nomeMusica: "Poesia de Concreto",
    nomeArtista: "Djonga",
    clipeMusica: "https://www.youtube.com/watch?v=y2xK3mP0G2I",
    dataLancamento: "2019-03-13",
    duracao: 214,
    imagemCapa: capaSubway,
    idGeneroMusicals: [
      { idGeneroMusical: 1, generoMusical1: "Rap" },
      { idGeneroMusical: 3, generoMusical1: "Drill" },
    ],
  },
  {
    idMusica: 5,
    nomeMusica: "Vida Loka Pt. II",
    nomeArtista: "Racionais MC's",
    clipeMusica: "https://www.youtube.com/watch?v=4M8iC5l0m3s",
    dataLancamento: "2002-10-20",
    duracao: 348,
    imagemCapa: capaLowrider,
    idGeneroMusicals: [{ idGeneroMusical: 1, generoMusical1: "Rap" }],
  },
  {
    idMusica: 6,
    nomeMusica: "Kenny G",
    nomeArtista: "Matuê",
    clipeMusica: "https://www.youtube.com/watch?v=c-8hF1h5e3A",
    dataLancamento: "2019-08-22",
    duracao: 192,
    imagemCapa: capaBrutalist,
    idGeneroMusicals: [{ idGeneroMusical: 2, generoMusical1: "Trap" }],
  },
  {
    idMusica: 7,
    nomeMusica: "Sinal Fechado",
    nomeArtista: "BK' & JXNV$",
    clipeMusica: null,
    dataLancamento: "2022-11-17",
    duracao: 205,
    imagemCapa: capaSubway,
    idGeneroMusicals: [
      { idGeneroMusical: 3, generoMusical1: "Drill" },
      { idGeneroMusical: 4, generoMusical1: "Underground" },
    ],
  },
  {
    idMusica: 8,
    nomeMusica: "By Your Side",
    nomeArtista: "SADE",
    clipeMusica: "https://youtu.be/C8QJmI_V3j4?si=FHQDbTwyyJO19BbA",
    dataLancamento: "2000-10-03",
    duracao: 265,
    imagemCapa: capaLowrider,
    idGeneroMusicals: [{ idGeneroMusical: 4, generoMusical1: "Underground" }],
  },
];
