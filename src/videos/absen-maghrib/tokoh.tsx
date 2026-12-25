import React from "react";
import { random } from "remotion";
import { Par, Puppet, PuppetProps, osc, useShot } from "../pasar-surup/kit";

/** Hijau pucat = Sosok. Emas = rumah & langgar yang aman. Biru = luar rumah selepas maghrib. */
export const SOSOK = "#8dffa0", LAMPU = "#ffd48a", NILA = "#7f9bff", SENJA = "#ff6a2a";
type P = Omit<PuppetProps, "top" | "bottom"> & Partial<PuppetProps>;
const kain = (id: string, a: string, b: string) => <defs><pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill={a} /><path d="M0 4 H14 M4 0 V14" stroke="#e9e3cf" strokeWidth="1.4" /><path d="M0 10 H14 M10 0 V14" stroke={b} strokeWidth="2.8" opacity=".8" /></pattern></defs>;
const Peci = ({ c = "#17161a" }) => <><path d="M-32 -184 L-28 -211 Q0 -219 28 -211 L32 -184 Q0 -196 -32 -184Z" fill={c} /><path d="M-28 -211 Q0 -204 28 -211" stroke="#fff3" fill="none" /></>;
const Sampir = <>{kain("krng", "#2f5f9a", "#142a4a")}<path d="M-27 -134 Q-18 -143 -8 -140 L30 -84 L24 -66 L12 -70 L-26 -118Z" fill="url(#krng)" /><path d="M-22 -138 L22 -74" stroke="#0004" strokeWidth="1.2" /></>;
const KOKO = "#e4e2d2";
/** Dimas: baju koko, peci, sarung biru kotak. Saat kelayaban sarungnya disampirkan. */
export const Dimas: React.FC<P & { sampir?: boolean }> = ({ sampir, ...p }) => <Puppet top={KOKO} bottom="#3b4660" seed="dimas" skin="#b57d50" over={sampir && !p.back ? Sampir : undefined} onHead={<Peci />} {...p} />;
/** Sosok: rupa Dimas (atau Raka), matanya tidak berkedip, senyumnya terlalu lebar, tidak punya bayangan. */
export const Sosok: React.FC<P & { senyum?: number; raka?: boolean }> = ({ senyum = 0, raka, talk = 0, ...p }) => {
  const w = 9 + senyum * 18, d = 2 + senyum * 13 + talk * 5;
  return <Puppet top={raka ? "#4f7f5b" : KOKO} bottom="#3b4660" seed="sosok" skin="#a99a78" noBlink shadow={false} eyes="wide" {...p} onHead={<>{raka ? null : <Peci />}{!p.back && <>
    {[-11.5, 11.5].map((x) => <g key={x}><ellipse cx={x} cy={-174} rx={8.6 + senyum} ry={8.6 + senyum * 2} fill={senyum > 0.5 ? "#0b0a09" : "#f6f1e3"} /><circle cx={x + (p.look?.[0] ?? 0)} cy={-174 + (p.look?.[1] ?? 0)} r={1.9 - senyum * 0.4} fill={senyum > 0.5 ? "#e8ffe0" : "#17100d"} /></g>)}
    {(senyum > 0 || talk > 0.1) && <><path d={`M${-w} ${-156 - senyum * 6} Q0 ${-150 + d} ${w} ${-156 - senyum * 6} Q0 ${-152 + d * 0.1} ${-w} ${-156 - senyum * 6}Z`} fill="#1a0706" />
      {senyum > 0.4 && Array.from({ length: 11 }, (_, i) => { const k = Math.abs(i - 5); return <path key={i} d={`M${-19 + i * 3.6} ${-155.5 - k * k * 0.11 * senyum} h3 v${4.6 - k * 0.45} h-3Z`} fill="#e4dbb8" />; })}</>}</>}</>} />;
};
export const Raka: React.FC<P> = (p) => <Puppet top="#4f7f5b" bottom="#5a4634" seed="raka" skin="#9c6a42" {...p} />;
export const Ustaz: React.FC<P> = (p) => <Puppet top="#c9c4ae" bottom="#000" skirt="#4a5f52" seed="ustaz" skin="#ab7348" hairC="#4a4640" {...p} onHead={<><Peci c="#ece8da" />{!p.back && <path d="M-22 -150 Q-18 -128 0 -124 Q18 -128 22 -150 Q12 -141 0 -142 Q-12 -141 -22 -150Z" fill="#4a4640" />}{p.onHead}</>} />;
export const Santri: React.FC<P & { v?: number }> = ({ v = 0, ...p }) => <Puppet top={["#b7c4a0", "#c9b48a", "#9fb3c4", "#cdb0a0"][v % 4]} bottom="#444" seed={"st" + v} skin={["#a87046", "#b57d50"][v % 2]} onHead={v % 3 ? <Peci c={["#17161a", "#5a2f2a", "#24423a"][v % 3]} /> : undefined} {...p} />;
/** Bersila: badan boneka dipotong di pinggang lalu ditutup lipatan sarung. y = alas duduk. */
export const Sila: React.FC<{ x: number; y: number; s?: number; id: string; c?: string; c2?: string; children: (p: { x: number; y: number; s: number; shadow: boolean }) => React.ReactNode }> = ({ x, y, s = 1, id, c = "#2f5f9a", c2 = "#142a4a", children }) => (
  <g><ellipse cx={x} cy={y + 2 * s} rx={52 * s} ry={8 * s} fill="#000" opacity=".3" /><clipPath id={`cl${id}`}><rect x={-600} y={-900} width={1500} height={900 + y - 8 * s} /></clipPath><g clipPath={`url(#cl${id})`}>{children({ x, y: y + 44 * s, s, shadow: false })}</g>
    {kain("sr" + id, c, c2)}<g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#cut)"><path d="M-46 -2 Q-50 -22 -27 -27 Q0 -33 27 -27 Q50 -22 46 -2 Q24 8 0 5 Q-24 8 -46 -2Z" fill={`url(#sr${id})`} /><path d="M-34 -14 Q-10 -4 8 3 M34 -16 Q18 -8 4 -3" stroke="#0006" strokeWidth="1.6" fill="none" /></g></g>
);
/** Bagian dalam langgar: dinding papan, jendela, lampu gantung, tikar. */
export const Langgar: React.FC<{ y?: number; nyala?: number; malam?: string }> = ({ y = 330, nyala = 1, malam = "#0d1430" }) => (
  <><rect x={-250} y={-250} width={800} height={y + 250} fill="#a9b58f" />{Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${-200 + i * 27} -250 V${y}`} stroke="#0003" strokeWidth="1.4" />)}
    {[22, 206].map((x) => <g key={x} filter="url(#sh)"><rect x={x - 5} y={96} width={52} height={96} fill="#5f4a30" /><rect x={x} y={101} width={42} height={86} fill={malam} /><path d={`M${x + 14} 101 V187 M${x + 28} 101 V187`} stroke="#5f4a30" strokeWidth="3" /></g>)}
    <rect x={-250} y={y - 62} width={800} height={62} fill="#6d8a68" /><rect x={-250} y={y - 66} width={800} height={5} fill="#4d5f3f" />
    <rect x={-250} y={y} width={800} height={500} fill="#7d5a3a" /><g filter="url(#sh)"><path d={`M-120 ${y + 12} H390 V760 H-120Z`} fill="#9a7f4f" /></g>{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M-120 ${y + 22 + i * 13} H390`} stroke={i % 3 ? "#6f5733" : "#8c3f35"} strokeWidth={i % 3 ? 1.4 : 3} opacity=".6" />)}
    <path d="M135 -250 V64" stroke="#2a2018" strokeWidth="2" /><path d="M112 78 Q135 48 158 78Z" fill="#3c4a3a" filter="url(#sh)" /><circle cx={135} cy={82} r={8} fill={nyala > 0.3 ? "#fff6d0" : "#5b5648"} /></>
);
export const Rehal: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#cut)"><path d="M-24 0 L16 -26 L20 -21 L-18 4Z M24 0 L-16 -26 L-20 -21 L18 4Z" fill="#6b3f22" /><path d="M-26 -30 Q-12 -36 0 -28 Q12 -36 26 -30 V-24 Q12 -30 0 -22 Q-12 -30 -26 -24Z" fill="#efe8d2" /></g>;
/** Batang bambu; bergoyang pelan. */
export const Bambu: React.FC<{ x: number; w?: number; c?: string; seed?: string }> = ({ x, w = 12, c = "#3c5a48", seed = "b" }) => {
  const { q } = useShot(); const l = (random(seed) - 0.5) * 9 + osc(q, 4.6, 0.5, random(seed + "o"));
  return <g transform={`translate(${x} 480) skewX(${l})`} filter="url(#cut)"><rect x={-w / 2} y={-640} width={w} height={760} fill={c} /><rect x={-w / 2} y={-640} width={w * 0.28} height={760} fill="#fff" opacity=".1" />
    {Array.from({ length: 11 }, (_, i) => { const y = -600 + i * 64 + random(seed + i) * 18; const s = i % 2 ? 1 : -1; return <g key={i}><path d={`M${-w / 2 - 1.5} ${y} h${w + 3} v4 h${-w - 3}Z`} fill="#0005" />{i < 7 && [0, 1, 2].map((k) => <path key={k} d={`M${s * w * 0.4} ${y} q${s * (12 + k * 6)} ${-12 + k * 9} ${s * (30 + k * 5)} ${-6 + k * 14} q${-s * 16} ${k * 2 - 1} ${-s * (30 + k * 5)} ${8 - k * 12}Z`} fill={c} />)}</g>; })}</g>;
};
export const KebunBambu: React.FC<{ gelap?: boolean }> = ({ gelap }) => <>
  <Par d={0.35}>{Array.from({ length: 13 }, (_, i) => <Bambu key={i} x={-60 + i * 32} w={7} c={gelap ? "#35466e" : "#7a5140"} seed={"ba" + i} />)}</Par>
  <Par d={0.7}>{[-30, 14, 62, 206, 246, 300].map((x, i) => <Bambu key={i} x={x} w={12} c={gelap ? "#2a3a5a" : "#57402f"} seed={"bb" + i} />)}<path filter="url(#sh)" d="M-200 372 Q0 356 135 368 T470 362 V760 H-200Z" fill={gelap ? "#232f4c" : "#4a3626"} /></Par></>;
export const BambuDepan: React.FC = () => <Par d={1.8}><Bambu x={-6} w={34} c="#04060a" seed="bz" /><Bambu x={280} w={40} c="#04060a" seed="by" /></Par>;
/** Langgar dari luar. */
export const LanggarLuar: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#sh)">
  <path d="M-76 0 V-70 H76 V0Z" fill="#8c7a58" /><path d="M-96 -66 L-52 -104 H52 L96 -66Z" fill="#6d3524" /><path d="M-46 -104 L0 -150 L46 -104Z" fill="#7d3f2a" /><path d="M0 -150 V-164" stroke="#c9a04a" strokeWidth="3" /><circle cy={-166} r={5} fill="#c9a04a" />
  {[-56, 32].map((q) => <g key={q}><rect x={q} y={-54} width={24} height={34} fill={on > 0.3 ? "#ffd98a" : "#1a1c2c"} /><path d={`M${q + 12} -54 v34 M${q} -37 h24`} stroke="#4a3018" strokeWidth="2.4" /></g>)}<rect x={-16} y={-52} width={32} height={52} fill={on > 0.3 ? "#ffe6a6" : "#141624"} /><path d="M-90 0 H90 V9 H-90Z" fill="#5a4a34" />
  <g transform="translate(62 -112)"><path d="M0 0 V34" stroke="#2a2a2e" strokeWidth="3" /><path d="M-4 -5 L16 -13 V13 L-4 5Z" fill="#c6c8c4" /></g></g>;
/** Meja makan kecil dengan kursi. */
export const Kursi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} filter="url(#cut)"><path d="M-30 0 V-128 H-22 V-62 H22 V-128 H30 V0 H22 V-50 H-22 V0Z" fill="#5a351e" /><path d="M-26 -122 H26 V-108 H-26Z M-26 -96 H26 V-84 H-26Z" fill="#6d4427" /><path d="M-32 -64 H32 V-54 H-32Z" fill="#7a4d2c" /></g>;
export const Meja: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 150 }) => <g filter="url(#sh)"><rect x={x - w / 2 + 8} y={y} width={9} height={90} fill="#4a2c19" /><rect x={x + w / 2 - 17} y={y} width={9} height={90} fill="#4a2c19" /><rect x={x - w / 2} y={y - 9} width={w} height={12} rx={2} fill="#7d5030" /><path d={`M${x - 22} ${y - 20} H${x + 14} Q${x + 10} ${y - 9} ${x - 4} ${y - 9} Q${x - 18} ${y - 9} ${x - 22} ${y - 20}Z`} fill="#dcd6c2" /><ellipse cx={x - 4} cy={y - 21} rx={16} ry={5} fill="#f4efdf" /></g>;
/** Bingkai jendela besar di depan kamera (mengintip). */
export const Intip: React.FC<{ c?: string; jeruji?: boolean }> = ({ c = "#07080e", jeruji }) => <Par d={1.5}><path fillRule="evenodd" d="M-300 -300 H600 V800 H-300Z M44 92 V372 H226 V92Z" fill={c} filter="url(#cut)" />{jeruji && <path d="M104 92 V372 M166 92 V372" stroke={c} strokeWidth="7" />}</Par>;
