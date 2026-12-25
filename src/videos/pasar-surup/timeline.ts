import data from "./data/timing.json";

// Sumber waktu: data/timing.json, ditulis oleh suara/mix.py dari audio final.
export const FPS = 30;
const fr = (s: number) => Math.round(s * FPS);

export type Shot = { id: string; mulai: number; selesai: number };
export type Baris = { shot: string; tokoh: string; teks: string; mulai: number; selesai: number };

export const SHOTS: Shot[] = data.shots;
export const BARIS: Baris[] = data.baris;
export const MULUT: number[] = data.mulut;
export const DURASI = fr(data.total);
export const frames = (s: Shot) => ({ from: fr(s.mulai), durationInFrames: fr(s.selesai) - fr(s.mulai) });
