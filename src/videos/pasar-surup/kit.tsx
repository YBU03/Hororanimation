import React, { createContext, useContext, useMemo } from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Baris, BARIS, FPS, MULUT, Shot } from "./timeline";

/* ---------- waktu ---------- */
export const FONT = "Archivo, 'Liberation Sans', sans-serif";
export const RED = "#a8201c";
export const ORANGE = "#e06a26";
const ShotCtx = createContext<Shot>({ id: "S01", mulai: 0, selesai: 1 });
export const ShotProvider = ShotCtx.Provider;
/** Data waktu per video; bawaannya Pasar Surup. */
export type Data = { baris: Baris[]; mulut: number[] };
const DataCtx = createContext<Data>({ baris: BARIS, mulut: MULUT });
export const DataProvider = DataCtx.Provider;
export const useData = () => useContext(DataCtx);

/** t: detik halus di dalam shot. q: detik 12 fps (gerak patah-patah khas stop motion). */
export const useShot = () => {
  const shot = useContext(ShotCtx);
  const { baris, mulut } = useData();
  const f = useCurrentFrame();
  const abs = f + Math.round(shot.mulai * FPS);
  const lines = baris.filter((b) => b.shot === shot.id);
  return {
    f,
    t: f / FPS,
    q: Math.floor((f / FPS) * 12) / 12,
    dur: shot.selesai - shot.mulai,
    line: (k: number) => ({ a: lines[k].mulai - shot.mulai, b: lines[k].selesai - shot.mulai }),
    talk: (who: string) => {
      const now = abs / FPS;
      const on = lines.some((l) => l.tokoh === who && now >= l.mulai && now <= l.selesai);
      return on ? mulut[Math.floor(abs / 2) * 2] ?? 0 : 0;
    },
  };
};
export const ramp = (t: number, a: number, b: number, from = 0, to = 1, ease: (n: number) => number = Easing.inOut(Easing.ease)) =>
  interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const osc = (t: number, period: number, amp: number, ph = 0) => Math.sin((t / period + ph) * Math.PI * 2) * amp;
export const pop = (t: number, a: number) => ramp(t, a, a + 0.28, 0, 1, Easing.out(Easing.back(2.2)));
const R = (s: string | number, a = 0, b = 1) => a + random(s) * (b - a);

/* ---------- panggung & kamera ---------- */
export type Cam = [number, number, number];
export const CamCtx = createContext<Cam>([135, 240, 1]);
export type Mood = "day" | "fog" | "dusk" | "night" | "home" | "homeNight";
const TINT: Record<Mood, [string, number]> = {
  day: ["#e9e2c4", 0.16], fog: ["#8fa0a0", 0.22], dusk: ["#ff9a3d", 0.2], night: ["#1b2f6b", 0.24], home: ["#ffc873", 0.22], homeNight: ["#26345f", 0.32],
};
export const Defs: React.FC = () => (
  <defs>
    <filter id="cut" x="-15%" y="-15%" width="130%" height="130%" colorInterpolationFilters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="4" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="1.5" xChannelSelector="R" yChannelSelector="G" result="d" />
      <feColorMatrix in="n" values="0 0 0 0 .08  0 0 0 0 .05  0 0 0 0 .03  0 0 .5 0 -.2" result="g" />
      <feComposite in="g" in2="d" operator="in" result="gi" />
      <feMerge result="m"><feMergeNode in="d" /><feMergeNode in="gi" /></feMerge>
      <feDropShadow in="m" dx="2" dy="3" stdDeviation="1.7" floodColor="#0a0605" floodOpacity=".5" />
    </filter>
    <filter id="sh" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="1.6" dy="2.6" stdDeviation="1.6" floodColor="#0a0605" floodOpacity=".45" /></filter>
    <filter id="blur" x="-30%" y="-150%" width="160%" height="400%"><feGaussianBlur stdDeviation="9" /></filter>
    <filter id="blurS" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="3" /></filter>
    <radialGradient id="glow"><stop offset="0" stopColor="#ffdf8a" stopOpacity=".85" /><stop offset=".4" stopColor="#ffb347" stopOpacity=".32" /><stop offset="1" stopColor="#ff9a2f" stopOpacity="0" /></radialGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff3c0" stopOpacity=".7" /><stop offset="1" stopColor="#fff3c0" stopOpacity="0" /></linearGradient>
  </defs>
);

export const Stage: React.FC<{
  mood: Mood; from?: Cam; to?: Cam; ease?: (n: number) => number; shake?: number; tint?: number; children: React.ReactNode;
}> = ({ mood, from = [135, 240, 1.03], to = [135, 240, 1.1], ease = Easing.inOut(Easing.ease), shake = 0, tint, children }) => {
  const { f, t, dur } = useShot();
  const k = ease(Math.min(1, t / dur));
  const sx = shake ? (random(`x${f}`) - 0.5) * shake : 0;
  const sy = shake ? (random(`y${f}`) - 0.5) * shake : 0;
  const cam: Cam = [from[0] + (to[0] - from[0]) * k + sx, from[1] + (to[1] - from[1]) * k + sy, from[2] + (to[2] - from[2]) * k];
  const boil = Math.floor(t * 6) % 3;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0908" }}>
      <CamCtx.Provider value={cam}>
        <svg viewBox="0 0 270 480" width={1080} height={1920} style={{ position: "absolute" }}>
          <Defs />
          {children}
        </svg>
      </CamCtx.Provider>
      <Img src={staticFile("img/kertas.jpg")} style={{
        position: "absolute", left: -110, top: -190, width: 1300, height: 2300, mixBlendMode: "multiply", opacity: 0.8,
        transform: `translate(${(135 - cam[0]) * 4 * cam[2] + boil * 1.5}px, ${(240 - cam[1]) * 4 * cam[2] - boil}px) scale(${cam[2]})`,
      }} />
      <AbsoluteFill style={{ backgroundColor: TINT[mood][0], opacity: tint ?? TINT[mood][1], mixBlendMode: mood === "night" || mood === "homeNight" || mood === "fog" ? "multiply" : "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 78% 68% at 50% 46%, transparent 45%, rgba(8,5,4,.5) 115%)" }} />
    </AbsoluteFill>
  );
};
/** Lapisan paralaks. d=1 ikut kamera penuh, d kecil = jauh, d>1 = sangat dekat. */
export const Par: React.FC<{ d?: number; children: React.ReactNode }> = ({ d = 1, children }) => {
  const [x, y, z] = useContext(CamCtx);
  return <g transform={`translate(135 240) scale(${1 + (z - 1) * d}) translate(${-(135 + (x - 135) * d)} ${-(240 + (y - 240) * d)})`}>{children}</g>;
};

/* ---------- latar ---------- */
const SKY: Record<Mood, [string, string]> = {
  day: ["#c3cdb8", "#e3dfbf"], fog: ["#a4aca6", "#cdd0c6"], dusk: ["#c4541f", "#f3a548"], night: ["#0c1226", "#22305a"], home: ["#cf9f5e", "#dcb377"], homeNight: ["#6f5a44", "#8a6f50"],
};
export const Sky: React.FC<{ m: Mood }> = ({ m }) => (
  <>
    <linearGradient id={`sky${m}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={SKY[m][0]} /><stop offset=".75" stopColor={SKY[m][1]} /></linearGradient>
    <rect x={-200} y={-200} width={670} height={880} fill={`url(#sky${m})`} />
  </>
);
export const Sun: React.FC<{ x: number; y: number; r?: number; c?: string }> = ({ x, y, r = 26, c = "#ffcf73" }) => (
  <><circle cx={x} cy={y} r={r * 3.4} fill="url(#glow)" /><circle cx={x} cy={y} r={r} fill={c} filter="url(#sh)" /></>
);
type HM = "day" | "fog" | "dusk" | "night";
const HILL: Record<HM, string[]> = {
  day: ["#9fae90", "#82946f", "#6a7f58", "#526845"], fog: ["#a3aca4", "#8b968e", "#738076", "#5a675c"],
  dusk: ["#b9542a", "#8f3c20", "#642a19", "#3d1c13"], night: ["#1e2b50", "#192443", "#131b34", "#0d1326"],
};
const Peak: React.FC<{ x: number; y: number; w: number; h: number; c: string; snow: string }> = ({ x, y, w, h, c, snow }) => (
  <g filter="url(#sh)">
    <path d={`M${x - w} ${y} L${x - w * 0.42} ${y - h * 0.5} L${x - w * 0.3} ${y - h * 0.46} L${x} ${y - h} L${x + w * 0.26} ${y - h * 0.62} L${x + w * 0.4} ${y - h * 0.58} L${x + w} ${y}Z`} fill={c} />
    <path d={`M${x} ${y - h} L${x + w * 0.26} ${y - h * 0.62} L${x + w * 0.4} ${y - h * 0.58} L${x + w} ${y} L${x + w * 0.2} ${y} L${x + w * 0.08} ${y - h * 0.5}Z`} fill={snow} opacity=".28" />
  </g>
);
export const Hills: React.FC<{ m: HM; y?: number }> = ({ m, y = 300 }) => {
  const c = HILL[m]; const dk = "#0a0a14";
  return (
    <>
      <Par d={0.25}><Peak x={62} y={y + 30} w={150} h={155} c={c[0]} snow={dk} /><Peak x={178} y={y + 40} w={190} h={215} c={c[0]} snow={dk} /></Par>
      <Par d={0.45}><g filter="url(#sh)"><path d={`M-200 ${y + 10} Q-90 ${y - 60} 10 ${y - 14} T170 ${y - 20} T470 ${y - 40} V760 H-200Z`} fill={c[1]} />
        {Array.from({ length: 26 }, (_, i) => { const x = -120 + i * 20 + R(`h${i}`, -6, 6); const yy = y - 4 + Math.sin(i * 0.9) * 14; const h = R(`hh${i}`, 14, 26); return <path key={i} d={`M${x - 6} ${yy + 10} L${x} ${yy - h} L${x + 6} ${yy + 10}Z`} fill={c[1]} />; })}</g></Par>
      <Par d={0.7}><path filter="url(#sh)" d={`M-200 ${y + 50} Q-60 ${y + 5} 60 ${y + 36} T250 ${y + 24} T470 ${y + 20} V760 H-200Z`} fill={c[2]} /></Par>
    </>
  );
};
export const Ground: React.FC<{ m: HM; y?: number }> = ({ m, y = 350 }) => (
  <path filter="url(#sh)" d={`M-200 ${y + 8} Q-40 ${y - 16} 90 ${y + 4} T300 ${y - 4} T470 ${y} V760 H-200Z`} fill={HILL[m][3]} />
);
export const Grass: React.FC<{ y: number; c: string; seed?: string; n?: number; sway?: number; h?: number; x0?: number; x1?: number }> = ({ y, c, seed = "g", n = 46, sway = 1, h = 22, x0 = -30, x1 = 300 }) => {
  const { q } = useShot();
  return (
    <g filter="url(#sh)">{Array.from({ length: n }, (_, i) => {
      const x = x0 + ((x1 - x0) * i) / n + R(seed + i, -4, 4); const hh = R(seed + "h" + i, 0.5, 1.2) * h; const b = R(seed + "b" + i, -5, 5) + osc(q, 2.6, 3 * sway, i * 0.07);
      return <path key={i} d={`M${x - 2} ${y + R(seed + i + "y", 0, 6)} Q${x + b * 0.4} ${y - hh * 0.6} ${x + b} ${y - hh} Q${x + b * 0.4 + 2} ${y - hh * 0.5} ${x + 2.4} ${y + 6}Z`} fill={c} />;
    })}</g>
  );
};
export const Pine: React.FC<{ x: number; y: number; s?: number; c?: string; sway?: number }> = ({ x, y, s = 1, c = "#40553a", sway = 1 }) => {
  const { q } = useShot();
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${osc(q, 4, 0.9 * sway, x * 0.01)})`} filter="url(#cut)">
      <path d="M-5 0 L-3 -60 H3 L5 0Z" fill="#3a2a20" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-38 + i * 7} ${-34 - i * 28} L${-24 + i * 5} ${-38 - i * 28} L0 ${-86 - i * 28} L${24 - i * 5} ${-38 - i * 28} L${38 - i * 7} ${-34 - i * 28} Q0 ${-26 - i * 28} ${-38 + i * 7} ${-34 - i * 28}Z`} fill={c} style={{ filter: `brightness(${0.86 + i * 0.1})` }} />)}
    </g>
  );
};
export const Path: React.FC<{ c?: string }> = ({ c = "#8d7350" }) => (
  <g filter="url(#sh)"><path d="M66 560 Q150 440 116 398 Q100 374 146 350 L162 350 Q128 376 156 400 Q212 440 232 560Z" fill={c} />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={R("pp" + i, 118, 190)} cy={R("pq" + i, 408, 480)} rx={R("pr" + i, 2, 5)} ry={R("ps" + i, 1, 2.4)} fill="#0003" />)}</g>
);
export const Fog: React.FC<{ y?: number; o?: number; c?: string; n?: number; alas?: boolean }> = ({ y = 330, o = 0.5, c = "#e4e8e2", n = 6, alas }) => {
  const { t } = useShot();
  return <g filter="url(#blur)" opacity={o}>{alas && <rect x={-120} y={y + 6} width={560} height={260} fill={c} />}{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={((R("fx" + i, 0, 420) + t * R("fv" + i, 5, 16)) % 440) - 80} cy={y + R("fy" + i, -36, 36)} rx={R("fr" + i, 60, 110)} ry={R("fh" + i, 9, 20)} fill={c} />)}</g>;
};
export const Rain: React.FC<{ o?: number; c?: string; n?: number }> = ({ o = 0.55, c = "#cfdde6", n = 70 }) => {
  const { f } = useShot();
  return <g opacity={o}>{Array.from({ length: n }, (_, i) => { const v = R("rv" + i, 16, 24); const y = ((R("ry" + i, 0, 560) + f * v) % 560) - 40; const x = R("rx" + i, -20, 300) - y * 0.12; return <path key={i} d={`M${x} ${y} l-3 ${v}`} stroke={c} strokeWidth={R("rw" + i, 0.5, 1.2)} />; })}</g>;
};
export const Leaves: React.FC<{ freeze: number; c?: string }> = ({ freeze, c = "#4a2415" }) => {
  const { t } = useShot(); const tt = Math.min(t, freeze);
  return <>{Array.from({ length: 16 }, (_, i) => <ellipse key={i} filter="url(#sh)" rx={R("lr" + i, 4, 8)} ry={R("ls" + i, 2, 3.4)} fill={c} transform={`translate(${R("lx" + i, -60, 250) + tt * R("lv" + i, 40, 90)} ${R("ly" + i, 100, 400) + tt * 26 + osc(tt, 1.2, 9, i * 0.3)}) rotate(${R("la" + i, 0, 360) + tt * 170})`} />)}</>;
};
const blob = (seed: string, w: number, h: number) => {
  const n = 9; const p = Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; const k = R(seed + i, 0.84, 1.08); const sq = 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) ** 0.55; return [Math.cos(a) * (w / 2) * k * sq, Math.sin(a) * (h / 2) * k * sq]; });
  const m = (a: number[], b: number[]) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`;
  return `M${m(p[n - 1], p[0])} ` + p.map((v, i) => `Q${v[0].toFixed(1)} ${v[1].toFixed(1)} ${m(v, p[(i + 1) % n])}`).join(" ") + "Z";
};
const SC = ["#8a867b", "#78746a", "#96928a", "#6b6860", "#827c6e"];
export const Stone: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string; seed?: string; r?: number; sh?: boolean }> = ({ x, y, w = 28, h = 18, c, seed = "s", r = 0, sh = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} filter={sh ? "url(#sh)" : undefined}>
    <path d={blob(seed, w, h)} fill={c ?? SC[Math.floor(R(seed + "c") * 5)]} />
    <path d={blob(seed, w * 0.78, h * 0.55)} transform={`translate(${-w * 0.05} ${-h * 0.16})`} fill="#fff" opacity=".12" />
    <path d={`M${-w * 0.1} ${-h * 0.1} l${w * 0.12} ${h * 0.16} l${-w * 0.03} ${h * 0.16}`} stroke="#0005" fill="none" strokeWidth=".8" />
    {R(seed + "m") > 0.72 && <ellipse cx={w * 0.12} cy={-h * 0.3} rx={w * 0.22} ry={h * 0.14} fill="#66774a" opacity=".8" />}
  </g>
);
/** Pagar batu; baris r=0 paling bawah. gap=[baris, kolom] dikosongkan. */
export const Wall: React.FC<{ x0: number; x1: number; y: number; rows: number; w?: number; h?: number; gap?: [number, number]; seed?: string; hot?: [number, number] }> = ({ x0, x1, y, rows, w = 28, h = 17, gap, seed = "w", hot }) => {
  const st = useMemo(() => { const o: React.ReactNode[] = []; for (let r = 0; r < rows; r++) for (let k = 0, x = x0 + (r % 2 ? w / 2 : 0); x < x1; k++, x += w * 0.95) { if (gap && gap[0] === r && gap[1] === k) continue; const s = `${seed}${r}-${k}`; o.push(<Stone key={s} seed={s} x={x + R(s + "x", -1.5, 1.5)} y={y - h / 2 - r * h * 0.84} w={w * 1.05} h={h * 1.08} r={R(s + "r", -4, 4)} sh={false} c={hot && hot[0] === r && hot[1] === k ? "#a5633f" : undefined} />); } return o; }, [x0, x1, y, rows, w, h, seed, gap, hot]);
  return <g filter="url(#sh)"><rect x={x0 - w / 2} y={y - rows * h * 0.84 + h * 0.3} width={x1 - x0 + w * 0.6} height={rows * h * 0.84 - h * 0.4} fill="#2d2a26" />{st}</g>;
};
export const Lamp: React.FC<{ x: number; y: number; on?: number; s?: number }> = ({ x, y, on = 1, s = 1 }) => {
  const { f } = useShot(); const k = on * (0.86 + 0.14 * random(`l${x}${Math.floor(f / 3)}`));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={62} fill="url(#glow)" opacity={k} />
      <g filter="url(#sh)"><path d="M-7 8 H7 L9 14 H-9Z" fill="#3b2417" /><path d="M-6 8 Q-9 -4 -4 -12 H4 Q9 -4 6 8Z" fill={on > 0.3 ? "#ffe9b0" : "#5b4a38"} opacity=".9" /><path d="M-5 -12 H5 V-15 H-5Z M0 -15 V-22" fill="#3b2417" stroke="#3b2417" /></g>
      {on > 0.05 && <path d={`M0 ${-9 * k} Q-5 1 0 5 Q5 1 0 ${-9 * k}Z`} fill="#ff9d2e" />}
    </g>
  );
};
export const Stall: React.FC<{ x: number; y: number; s?: number; c?: [string, string]; on?: number; up?: number; seed?: string }> = ({ x, y, s = 1, c = ["#7a2f22", "#c9a46a"], on = 1, up = 1, seed = "st" }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * up})`}>
    <g filter="url(#sh)"><rect x={-44} y={-84} width={5} height={84} fill="#2c1a12" /><rect x={39} y={-84} width={5} height={84} fill="#2c1a12" /></g>
    <Lamp x={0} y={-62} on={on} s={0.75} />
    <g filter="url(#sh)">
      <path d="M-56 -80 L-40 -112 H40 L56 -80Z" fill={c[0]} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-42 + i * 28} -80 L${-30 + i * 20} -112 h10 L${-28 + i * 28} -80Z`} fill={c[1]} opacity=".85" />)}
      <path d="M-56 -80 q7 10 14 0 q7 10 14 0 q7 10 14 0 q7 10 14 0 q7 10 14 0 q7 10 14 0 q7 10 14 0 q7 10 14 0Z" fill={c[0]} />
      <rect x={-50} y={-36} width={100} height={8} fill="#6a452c" /><rect x={-47} y={-28} width={94} height={28} fill="#43291b" />
      {[-34, -8, 20].map((bx, b) => <g key={b} transform={`translate(${bx} -36)`}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-6 + (i % 3) * 6 + (i > 2 ? 3 : 0)} cy={-6 - (i > 2 ? 5 : 0)} r={3.6} fill={["#b5482a", "#7d8a3a", "#d3a23c"][(b + Math.floor(R(seed + i) * 2)) % 3]} />)}<path d="M-12 -5 H13 L10 2 H-9Z" fill="#a67c4a" /></g>)}
    </g>
  </g>
);

/* ---------- boneka ---------- */
type V2 = [number, number];
export type Eyes = "open" | "wide" | "half" | "closed" | "happy";
export type PuppetProps = {
  x: number; y: number; s?: number; flip?: boolean; lean?: number; head?: number;
  la?: V2; ra?: V2; ll?: V2; rl?: V2;
  eyes?: Eyes; look?: V2; brow?: "flat" | "up" | "mad" | "sad"; mouth?: "flat" | "smile" | "sad" | "open"; talk?: number;
  top: string; bottom: string; skin?: string; hair?: "short" | "bun" | "blangkon" | "caping" | "none"; hairC?: string;
  hat?: "beanie" | "helmet"; hatC?: string; scarf?: string; skirt?: string; pack?: string; kind?: "jacket" | "kebaya" | "lurik" | "vest";
  back?: boolean; faceless?: boolean; wet?: boolean; shadow?: boolean; float?: boolean; noBlink?: boolean; hold?: React.ReactNode; onHead?: React.ReactNode; over?: React.ReactNode; seed?: string; opacity?: number;
};
const Limb: React.FC<{ p: V2; a: V2; w: number; len: number; c: string; c2: string; end: React.ReactNode; pin?: boolean }> = ({ p, a, w, len, c, c2, end, pin = true }) => {
  const up = `M${-w / 2} -3 Q0 -8 ${w / 2} -3 L${w / 2 - 0.6} ${len} Q0 ${len + 5} ${-w / 2 + 0.6} ${len}Z`; const lo = `M${-w / 2 + 1} -2 Q0 -6 ${w / 2 - 1} -2 L${w / 2 - 2.4} ${len} H${-w / 2 + 2.4}Z`;
  const body = (sh: boolean) => <g transform={`rotate(${a[0]})`}><g transform={`translate(0 ${len}) rotate(${a[1]})`}>{sh ? <path d={lo} fill="#000" /> : <><path d={lo} fill={c2} /><g transform={`translate(0 ${len})`}>{end}</g></>}</g><path d={up} fill={sh ? "#000" : c} />{!sh && pin && <circle cy={len} r={1.9} fill="#c2943a" stroke="#5a3d12" strokeWidth=".6" />}</g>;
  return <g transform={`translate(${p[0]} ${p[1]})`}><g transform="translate(1.6 2.4)" opacity=".22">{body(true)}</g>{body(false)}{pin && <circle r={2.7} fill="#c9993c" stroke="#5a3d12" strokeWidth=".7" />}</g>;
};
const Hand: React.FC<{ c: string; children?: React.ReactNode }> = ({ c, children }) => <><path d="M-5.5 -2 Q-8 8 -3 12 Q3 14 6 8 Q7 3 5.5 -2Z" fill={c} /><path d="M5 1 Q10 3 8 8 Q6 8 4 5Z" fill={c} /><path d="M-1.5 7 V12 M2 7 V12" stroke="#0003" strokeWidth=".8" />{children}</>;
const Boot = <><path d="M-6 -2 H6 L7 5 Q13 6 13 10 H-7Z" fill="#2a211c" /><path d="M-7 9.4 H13 V12 H-7Z" fill="#120d0b" /></>;

export const Puppet: React.FC<PuppetProps> = (p) => {
  const { q, t } = useShot();
  const { s = 1, la = [6, 6], ra = [-6, -6], ll = [2, 0], rl = [-2, 0], eyes = "open", look = [0, 0], brow = "flat", mouth = "flat", talk = 0, skin = "#b07a4e", hair = "short", hairC = "#1d1714", kind = "jacket", seed = "p" } = p;
  const breathe = osc(q, 3.2, 0.7, R(seed)); const hd = (p.head ?? 0) + osc(q, 4.1, 1.1, R(seed + "h"));
  const bl = (t + R(seed + "b", 0, 3)) % 3.3; const blink = !p.noBlink && bl < 0.12;
  const e: Eyes = blink ? "closed" : eyes; const dark = "#231814";
  const sleeve2 = kind === "vest" ? p.top : kind === "jacket" ? p.top : skin;
  const by = { flat: [0, 0], up: [-4, -5], mad: [-3, 4], sad: [2, -4] }[brow]; const er = e === "wide" ? 8.6 : 6.4;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${p.flip ? -s : s} ${s})`} opacity={p.opacity}>
      {p.shadow !== false && !p.float && <ellipse cx={2} cy={1} rx={34} ry={6} fill="#000" opacity=".3" filter="url(#blurS)" />}
      <g filter="url(#cut)" transform={`rotate(${p.lean ?? 0})`}>
        {p.pack && <g transform={`translate(0 ${breathe})`}><rect x={-37} y={-140} width={74} height={74} rx={13} fill={p.pack} /><rect x={-30} y={-154} width={60} height={17} rx={8} fill="#8a7d58" /><path d="M-26 -154 V-138 M26 -154 V-138" stroke="#3d3526" strokeWidth="3" /></g>}
        {p.skirt ? (
          <g>{!p.float && <><path d="M-15 -8 h11 v8 h-11Z M4 -8 h11 v8 h-11Z" fill={skin} /></>}
            <path d={`M-23 -72 H23 L${28 + osc(q, 2.8, 1.5)} -5 Q0 1 ${-28 + osc(q, 2.8, 1.5)} -5Z`} fill={p.skirt} />
            {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-18 + (i % 5) * 9} ${-60 + Math.floor(i / 5) * 19} l3.4 4 l-3.4 4 l-3.4 -4Z`} fill="#d9b779" opacity=".42" />)}</g>
        ) : (<>
          <Limb p={[-11, -68]} a={ll} w={17} len={31} c={p.bottom} c2={p.bottom} end={Boot} /><Limb p={[11, -68]} a={rl} w={17} len={31} c={p.bottom} c2={p.bottom} end={Boot} />
        </>)}
        <g transform={`translate(0 ${breathe})`}>
          <path d="M-8 -150 H8 V-134 H-8Z" fill={skin} /><path d="M-8 -140 H8 V-134 H-8Z" fill="#000" opacity=".2" />
          <path d="M-25 -132 Q-20 -141 -8 -141 Q0 -134 8 -141 Q20 -141 25 -132 L28 -65 Q0 -59 -28 -65Z" fill={p.top} />
          {kind === "jacket" && !p.back && <><path d="M0 -136 V-62" stroke="#0007" strokeWidth="1.3" strokeDasharray="2.2 1.4" /><path d="M-10 -142 L0 -132 L10 -142 L12 -135 L1 -126 L-1 -126 L-12 -135Z" fill="#000" opacity=".28" /><path d="M8 -112 h12 v13 q-6 4 -12 0Z M-20 -88 l10 -3 M20 -88 l-10 -3" fill="#0000001f" stroke="#0005" strokeWidth=".9" /><path d="M-28 -70 Q0 -64 28 -70 V-65 Q0 -59 -28 -65Z" fill="#000" opacity=".25" /></>}
          {kind === "vest" && <><path d="M-26 -108 Q0 -103 26 -108 V-100 Q0 -95 -26 -100Z M-27 -86 Q0 -81 27 -86 V-78 Q0 -73 -27 -78Z" fill="#ece9da" /><path d="M0 -136 V-62" stroke="#0006" strokeWidth="1.2" /></>}
          {kind === "kebaya" && !p.back && <path d="M-9 -141 L0 -108 L9 -141 M0 -108 V-64" stroke="#8d6b3f" strokeWidth="1.6" fill="none" />}
          {kind === "lurik" && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-21 + i * 6} -136 L${-23 + i * 6.6} -64`} stroke="#d8c6a0" strokeWidth=".9" opacity=".35" />)}
          {p.pack && !p.back && <path d="M-17 -140 Q-20 -112 -21 -84 M17 -140 Q20 -112 21 -84" stroke={p.pack} strokeWidth="5" fill="none" />}
          {p.wet && <><path d="M-25 -132 Q-14 -120 -2 -128 Q8 -116 25 -130 L26 -108 Q6 -96 -26 -108Z" fill="#06151a" opacity=".22" />{Array.from({ length: 9 }, (_, i) => { const k = (t * R("dv" + i, 0.35, 0.7) + R("dp" + i)) % 1; return <path key={i} d={`M${R("dx" + i, -26, 26)} ${-128 + k * 128} q-3.4 6 0 8 q3.4 -2 0 -8Z`} fill="#b9dcea" opacity={Math.min(1, (1 - k) * 3) * 0.85} />; })}</>}
          <Limb p={[-23, -127]} a={la} w={14} len={29} c={p.top} c2={sleeve2} end={<Hand c={skin} />} />
          <Limb p={[23, -127]} a={ra} w={14} len={29} c={p.top} c2={sleeve2} end={<g transform="scale(-1 1)"><Hand c={skin}><g transform="scale(-1 1)">{p.hold}</g></Hand></g>} />
          {p.over}
          <g transform={`rotate(${hd} 0 -140)`}>
            <path d="M-26 -148 Q0 -132 26 -148 Q14 -136 0 -136 Q-14 -136 -26 -148Z" fill="#000" opacity=".25" />
            {hair === "bun" && <circle cy={-212} r={11} fill={hairC} />}
            <circle cx={-31} cy={-172} r={6.4} fill={skin} /><circle cx={31} cy={-172} r={6.4} fill={skin} /><path d="M-33 -174 q4 2 1 6 M33 -174 q-4 2 -1 6" stroke="#0004" fill="none" />
            <path d="M-31 -178 Q-31 -207 0 -207 Q31 -207 31 -178 Q31 -143 0 -140 Q-31 -143 -31 -178Z" fill={skin} />
            {p.scarf ? null : p.back ? <path d="M-32 -178 Q-32 -209 0 -209 Q32 -209 32 -178 Q31 -152 14 -150 L8 -146 L0 -150 L-8 -146 L-14 -150 Q-31 -152 -32 -178Z" fill={hairC} /> : hair !== "none" && (
              <path d={hair === "bun" ? "M-32 -172 Q-34 -210 0 -210 Q34 -210 32 -172 Q26 -192 0 -196 Q-26 -192 -32 -172Z" : "M-32 -170 Q-36 -211 0 -211 Q36 -211 32 -170 L28 -186 L22 -181 L17 -190 L9 -184 L3 -192 L-6 -184 L-12 -191 L-19 -182 L-26 -188Z"} fill={hairC} />)}
            {hair === "blangkon" && <><path d="M-34 -184 Q-32 -214 0 -214 Q32 -214 34 -184 Q0 -200 -34 -184Z" fill="#4a3122" /><path d="M-30 -190 Q0 -206 30 -190 M-24 -200 Q0 -212 24 -200" stroke="#c9a46a" strokeWidth="1.4" fill="none" /></>}
            {hair === "caping" && <path d="M-52 -186 Q0 -196 52 -186 L4 -226 H-4Z" fill="#c2a064" stroke="#7d6236" strokeWidth="1" />}
            {!p.back && !p.faceless && <>
              <circle cx={-19} cy={-158} r={6} fill="#c4472e" opacity=".22" /><circle cx={19} cy={-158} r={6} fill="#c4472e" opacity=".22" />
              {[-11.5, 11.5].map((ex) => e === "closed" ? <path key={ex} d={`M${ex - 6.5} -173 q6.5 5 13 0`} stroke={dark} strokeWidth="2" fill="none" strokeLinecap="round" /> : e === "happy" ? <path key={ex} d={`M${ex - 6} -171 q6 -7 12 0`} stroke={dark} strokeWidth="2.2" fill="none" strokeLinecap="round" /> : (
                <g key={ex}><ellipse cx={ex} cy={-174} rx={er} ry={e === "half" ? er * 0.62 : er} fill="#f6f1e3" stroke="#0004" strokeWidth=".7" /><circle cx={ex + look[0]} cy={-174 + look[1]} r={e === "wide" ? 2.9 : 3.4} fill="#17100d" /><circle cx={ex + look[0] + 1} cy={-175.2 + look[1]} r=".9" fill="#fff" />{e === "half" && <path d={`M${ex - 7} -177.5 h14`} stroke={dark} strokeWidth="1.8" />}</g>))}
              {!p.hat && <path d={`M-19 ${-186 + by[0]} L-6 ${-186 + by[1]} M19 ${-186 + by[0]} L6 ${-186 + by[1]}`} stroke={dark} strokeWidth="2.6" strokeLinecap="round" />}
              <path d="M0 -170 q3.6 6 -1.4 7.4" stroke="#0005" strokeWidth="1.4" fill="none" strokeLinecap="round" />
              {talk > 0.1 ? <g><ellipse cy={-152.5} rx={6.4 - talk * 1.2} ry={1.4 + talk * 5.6} fill="#4d1512" /><ellipse cy={-150.6 + talk * 2} rx={3.6} ry={talk * 2.2} fill="#b5483f" /></g> : mouth === "open" ? <ellipse cy={-152} rx={4.6} ry={5.6} fill="#4d1512" /> : <path d={{ flat: "M-6.5 -153 H6.5", smile: "M-9 -156 Q0 -146 9 -156 Q0 -150 -9 -156Z", sad: "M-7 -150.5 Q0 -156.5 7 -150.5" }[mouth]} stroke="#5b1f17" strokeWidth="2.4" fill={mouth === "smile" ? "#5b1f17" : "none"} strokeLinecap="round" strokeLinejoin="round" />}
            </>}
            {p.faceless && !p.back && <><path d="M-14 -174 q5 4 10 0 M4 -174 q5 4 10 0" stroke="#0002" strokeWidth="3" fill="none" /><path d="M-24 -160 Q0 -142 24 -160 Q16 -144 0 -142 Q-16 -144 -24 -160Z" fill="#0002" /></>}
            {p.hat === "beanie" && <><path d="M-34 -183 Q-34 -220 0 -221 Q34 -220 34 -183Z" fill={p.hatC ?? ORANGE} />{[-20, -10, 0, 10, 20].map((i) => <path key={i} d={`M${i * 1.3} -188 Q${i * 1.2} -208 ${i * 0.4} -219`} stroke="#0003" fill="none" />)}<rect x={-36} y={-190} width={72} height={12} rx={5} fill={p.hatC ?? ORANGE} stroke="#0004" strokeWidth=".9" /><circle cy={-223} r={6.5} fill={p.hatC ?? ORANGE} stroke="#0003" /></>}
            {p.hat === "helmet" && <><path d="M-34 -186 Q-34 -220 0 -220 Q34 -220 34 -186Z" fill="#e9e5d6" /><path d="M-39 -187 Q0 -196 39 -187 V-182 Q0 -190 -39 -182Z" fill="#cfcab8" /><rect x={-6} y={-207} width={12} height={9} rx={2} fill="#54503f" /><circle cy={-202.5} r={3} fill="#fff2b0" /></>}
            {p.onHead}
            {p.scarf && (p.back ? <path d="M-38 -120 Q-42 -216 0 -217 Q42 -216 38 -120 Q0 -108 -38 -120Z" fill={p.scarf} /> : <><path fillRule="evenodd" d="M-39 -118 Q-44 -216 0 -217 Q44 -216 39 -118 Q0 -104 -39 -118Z M0 -141 Q27 -143 27 -172 Q25 -196 0 -197 Q-25 -196 -27 -172 Q-27 -143 0 -141Z" fill={p.scarf} /><path d="M-27 -150 Q-6 -122 30 -128 M27 -150 Q18 -134 -14 -122" stroke="#0004" fill="none" strokeWidth="1.4" /></>)}
          </g>
        </g>
      </g>
    </g>
  );
};
type Pp = Omit<PuppetProps, "top" | "bottom"> & Partial<PuppetProps>;
export const Damar: React.FC<Pp> = (p) => <Puppet top="#2c7560" bottom="#3b3b42" seed="damar" {...p} />;
export const Bayu: React.FC<Pp> = (p) => <Puppet top="#5a6a8c" bottom="#54463a" hat="beanie" seed="bayu" {...p} />;
export const Perempuan: React.FC<Pp> = (p) => <Puppet top="#d6ccb4" bottom="#000" skirt="#4a3527" kind="kebaya" scarf={RED} skin="#cbbda2" float noBlink seed="prm" {...p} />;
export const Ibu: React.FC<Pp> = (p) => <Puppet top="#93485a" bottom="#000" skirt="#5f352c" kind="kebaya" scarf="#7f6b90" skin="#a87048" seed="ibu" {...p} />;
export const Mbah: React.FC<Pp> = (p) => <Puppet top="#4f4036" bottom="#000" skirt="#6e5538" kind="lurik" hair="bun" hairC="#d3cec1" skin="#9c6a45" seed="mbah" {...p} />;
export const Sar: React.FC<Pp> = (p) => <Puppet top="#d1a51f" bottom="#33384a" kind="vest" hat="helmet" seed="sar" {...p} />;
const GH = [["#4d3528", "blangkon"], ["#3c2b38", "bun"], ["#37422f", "caping"], ["#5a3a26", "short"], ["#2f3a45", "blangkon"]] as const;
export const Ghost: React.FC<Pp & { v?: number }> = ({ v = 0, ...p }) => <Puppet top={GH[v % 5][0]} bottom="#000" skirt="#2d1e18" kind={v % 2 ? "kebaya" : "lurik"} hair={GH[v % 5][1]} hairC={v % 5 === 1 ? "#4b4440" : "#1d1714"} skin="#bba386" faceless seed={"g" + v} {...p} />;
/** Siklus jalan kaku. */
export const walk = (q: number, sp = 1, a = 24) => { const k = Math.sin(q * sp * Math.PI * 2); const k2 = Math.cos(q * sp * Math.PI * 2); return { ll: [k * a, -Math.max(0, k2) * a] as V2, rl: [-k * a, -Math.max(0, -k2) * a] as V2, la: [-k * a, -16] as V2, ra: [k * a, -16] as V2, bob: -Math.abs(k2) * 2.4 }; };

/* ---------- benda & teks ---------- */
export const Tx: React.FC<{ x: number; y: number; s?: number; c?: string; w?: number; a?: "start" | "middle" | "end"; ls?: number; children: React.ReactNode }> = ({ x, y, s = 12, c = "#222", w = 700, a = "middle", ls = 0, children }) => <text x={x} y={y} fontSize={s} fill={c} fontWeight={w} textAnchor={a} fontFamily={FONT} letterSpacing={ls}>{children}</text>;
/** Label kertas yang jatuh dan menempel. */
export const Tag: React.FC<{ x?: number; y?: number; w: number; at?: number; children: string; s?: number }> = ({ x = 135, y = 96, w, at = 0.15, children, s = 12 }) => {
  const { t } = useShot(); const k = ramp(t, at, at + 0.22, 0, 1, Easing.in(Easing.quad)); if (t < at) return null;
  return <g transform={`translate(${x} ${y - (1 - k) * 46}) rotate(${-2 + (1 - k) * 14}) scale(${1 + (1 - k) * 0.5})`} opacity={k}><path filter="url(#cut)" d={`M${-w / 2} -13 L${w / 2 - 2} -15 L${w / 2 + 1} 12 L${-w / 2 + 3} 14Z`} fill="#efe5cb" /><Tx x={0} y={s * 0.36} s={s} c="#2a1a10" ls={0.6}>{children}</Tx></g>;
};
export const Phone: React.FC<{ children: React.ReactNode; x?: number; y?: number; rot?: number }> = ({ children, x = 135, y = 250, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><g filter="url(#cut)"><rect x={-94} y={-172} width={188} height={344} rx={19} fill="#17181c" /><rect x={92.5} y={-90} width={4} height={34} rx={2} fill="#2b2d33" /></g>
    <svg x={-85} y={-157} width={170} height={314} viewBox="0 0 170 314">{children}</svg>
    <path d="M-85 -157 L-10 -157 L-85 60Z" fill="#fff" opacity=".05" /><rect x={-16} y={-166} width={32} height={4} rx={2} fill="#33363d" /></g>
);
export const BigHand: React.FC<{ x: number; y: number; r?: number; s?: number; sleeve?: string }> = ({ x, y, r = 0, s = 1, sleeve = "#5a6a8c" }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} filter="url(#cut)"><path d="M-15 60 L-13 260 H29 L25 60Z" fill={sleeve} /><path d="M-10 0 Q-10 -12 -1 -12 Q8 -12 8 0 L9 34 Q26 36 26 56 L24 78 H-14 L-13 40Z" fill="#b07a4e" /><path d="M-5 -8 Q-1 -11 4 -8 V-1 Q-1 1 -5 -1Z" fill="#e2b48f" /><path d="M9 34 Q12 48 8 58" stroke="#0004" fill="none" strokeWidth="1.4" /></g>
);
export const Room: React.FC<{ night?: boolean }> = ({ night }) => (
  <><Sky m={night ? "homeNight" : "home"} />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-150 + i * 27} -200 V372`} stroke="#0002" strokeWidth="1.4" />)}
    <g filter="url(#sh)"><rect x={-200} y={372} width={670} height={300} fill="#7f5836" /><rect x={-200} y={364} width={670} height={9} fill="#5d3d25" /></g>
    {[392, 418, 452].map((y) => <path key={y} d={`M-200 ${y} H470`} stroke="#0003" strokeWidth="1.3" />)}</>
);
/** Pintu; buka 0..1 menggambarkan daun pintu yang terayun. */
export const Door: React.FC<{ open?: number }> = ({ open = 1 }) => (
  <g><g filter="url(#sh)"><rect x={66} y={112} width={138} height={262} fill="#4a301e" /></g>
    <svg x={77} y={122} width={116} height={252} viewBox="77 122 116 252"><rect x={77} y={122} width={116} height={252} fill="#0b1224" /><path d="M77 330 Q120 316 193 334 V374 H77Z" fill="#131c33" /><Rain o={0.6} /></svg>
    <path filter="url(#sh)" d={`M77 122 L${193 - open * 128} ${122 + open * 10} V${374 + open * 9} L77 374Z`} fill="#6b452a" /><path d={`M${85 - open * 5} 138 H${184 - open * 122} V238 H${85 - open * 5}Z M${85 - open * 5} 256 H${184 - open * 122} V360 H${85 - open * 5}Z`} fill="#0002" /></g>
);
/** Tampilan siaran langsung di layar HP. */
export const Live: React.FC<{ children: React.ReactNode; n: number; q: number; t: number; dusk?: number }> = ({ children, n, t, dusk = 0 }) => {
  const ch = ["semangat bang", "hati-hati kak", "kangen Damar", "itu siapa di belakang?", "merinding", "bang pulang aja", "udah mau magrib", "kok sepi"]; const k = Math.floor(t / 0.9) + (dusk ? 3 : 0);
  return (
    <Phone><svg viewBox="50 170 170 314" width={170} height={314}><Sky m="day" /><Hills m="day" y={330} /><g opacity={dusk}><Sky m="dusk" /><Hills m="dusk" y={330} /></g>{children}</svg>
      <rect x={8} y={10} width={32} height={15} rx={4} fill="#e5322d" /><Tx x={24} y={21} s={9.5} c="#fff" w={800}>LIVE</Tx><rect x={114} y={10} width={48} height={15} rx={7} fill="#0008" /><Tx x={138} y={21} s={9} c="#fff">{`${n} rb`}</Tx>
      {[1, 2].map((i) => <g key={i} opacity={0.5 + i * 0.25}><rect x={6} y={262 + i * 18} width={ch[(k + i) % 8].length * 4.7 + 12} height={15} rx={7} fill="#0009" /><Tx x={12} y={273 + i * 18} s={8.5} c="#fff" a="start" w={600}>{ch[(k + i) % 8]}</Tx></g>)}</Phone>
  );
};

/* ---------- lapisan teks ---------- */
/** Label judul tetap di atas mulai S03 (kecuali kartu akhir). */
export const Judul: React.FC<{ children: string }> = ({ children }) => {
  const f = useCurrentFrame() - 4;
  if (f < 0) return null;
  const k = Math.min(1, f / 6);
  return (
    <div style={{ position: "absolute", top: 196, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#dcb685", color: "#2a1a10", fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: 7, padding: "11px 26px 11px 33px", clipPath: "polygon(1% 7%, 99% 0, 100% 92%, 0 100%)", transform: `rotate(-1.2deg) scale(${1.6 - k * 0.6})`, opacity: k }}>{children}</div>
    </div>
  );
};
export const Teks: React.FC = () => {
  const { baris } = useData();
  const now = useCurrentFrame() / FPS;
  const b = baris.find((x) => now >= x.mulai - 0.05 && now <= x.selesai + 0.12);
  if (!b) return null;
  return (
    <div style={{ position: "absolute", top: 1330, left: 110, right: 110, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 60, lineHeight: 1.18, textWrap: "balance", color: "#fff", textShadow: "0 0 5px #000, 0 3px 5px #000, 0 5px 18px rgba(0,0,0,.85)" }}>{b.teks}</div>
  );
};
