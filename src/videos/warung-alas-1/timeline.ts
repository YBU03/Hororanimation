import data from "./data/timing.json";
import type { Baris, Shot } from "../pasar-surup/timeline";

// Sumber waktu: data/timing.json, ditulis oleh suara/vokal.py dari narasi asli.
const fr = (s: number) => Math.round(s * 30);
export const SHOTS: Shot[] = data.shots;
export const DATA: { baris: Baris[]; mulut: number[] } = { baris: data.baris, mulut: data.mulut };
export const DURASI = fr(data.total);
export const frames = (s: Shot) => ({ from: fr(s.mulai), durationInFrames: fr(s.selesai) - fr(s.mulai) });
