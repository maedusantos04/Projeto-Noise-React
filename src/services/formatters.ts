import type { GeneroMusical } from "../types/genero";

export function formatarDuracao(segundos: number): string {
  if (!Number.isFinite(segundos) || segundos <= 0) return "00:00";
  const min = Math.floor(segundos / 60);
  const seg = Math.floor(segundos % 60);
  return `${String(min).padStart(2, "0")}:${String(seg).padStart(2, "0")}`;
}

export function formatarData(data: string): string {
  if (!data) return "-";
  const partes = data.substring(0, 10).split("-");
  if (partes.length !== 3) return data;
  return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

export function extrairAno(data: string): string {
  if (!data) return "----";
  return data.substring(0, 4);
}

export function nomeDoGenero(genero: GeneroMusical): string {
  return genero.generoMusical1 || "";
}

export function extrairYoutubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}
