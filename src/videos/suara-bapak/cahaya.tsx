import React, { useContext } from "react";
import { AbsoluteFill, Easing, Img, random, staticFile } from "remotion";
import { Cam, CamCtx, Defs, Lamp, Par, Puppet, PuppetProps, osc, useShot } from "../pasar-surup/kit";

/** Satu sumber cahaya. x,y,r di kanvas 270x480; i = terang; sx/sy = lonjong; fl = kedip api. */
export type Sinar = { x: number; y: number; r: number; c?: string; i?: number; sx?: number; sy?: number; fl?: number; d?: number };
export const API = "#ff9a3c", BULAN = "#8fb0ff", SENJA = "#ff6a2a", PAGI = "#fff0cf";

const Peta: React.FC<{ s: Sinar[]; id: string; k: number }> = ({ s, id, k }) => {
  const { f } = useShot();
  return <>{s.map((l, n) => {
    const fl = l.fl ? 1 - l.fl * random(`${id}${n}${Math.floor(f / 2)}`) : 1;
    return <Par key={n} d={l.d ?? 1}><radialGradient id={`${id}${n}`}><stop offset="0" stopColor={l.c ?? API} stopOpacity={Math.min(1, (l.i ?? 1) * fl * k)} /><stop offset=".45" stopColor={l.c ?? API} stopOpacity={Math.min(1, (l.i ?? 1) * fl * k * 0.5)} /><stop offset="1" stopColor={l.c ?? API} stopOpacity="0" /></radialGradient>
      <ellipse cx={l.x} cy={l.y} rx={l.r * (l.sx ?? 1)} ry={l.r * (l.sy ?? 1)} fill={`url(#${id}${n})`} style={{ mixBlendMode: "screen" }} /></Par>;
  })}</>;
};
/** Panggung dengan cahaya sungguhan: semua gelap (amb) kecuali yang terkena sinar. rim = boneka yang diberi garis cahaya. */
export const Panggung: React.FC<{
  amb: string; sinar: Sinar[]; bloom?: number; from?: Cam; to?: Cam; ease?: (n: number) => number; shake?: number; rim?: React.ReactNode; depan?: React.ReactNode; redup?: number; children: React.ReactNode;
}> = ({ amb, sinar, bloom = 0.3, from = [135, 240, 1.03], to = [135, 240, 1.12], ease = Easing.inOut(Easing.ease), shake = 0, rim, depan, redup = 0, children }) => {
  const { f, t, dur } = useShot(); const k = ease(Math.min(1, t / dur));
  const j = (n: string) => (shake ? (random(n + f) - 0.5) * shake : 0);
  const cam: Cam = [from[0] + (to[0] - from[0]) * k + j("x") + osc(t, 5.3, 0.7), from[1] + (to[1] - from[1]) * k + j("y") + osc(t, 4.1, 0.6), from[2] + (to[2] - from[2]) * k];
  const S = ({ children: c, blend }: { children: React.ReactNode; blend?: React.CSSProperties["mixBlendMode"] }) => <svg viewBox="0 0 270 480" width={1080} height={1920} style={{ position: "absolute", mixBlendMode: blend, isolation: "isolate" }}>{c}</svg>;
  const boil = Math.floor(t * 6) % 3;
  return (
    <AbsoluteFill style={{ backgroundColor: "#050507", filter: "brightness(1.32) contrast(1.05)" }}>
      <CamCtx.Provider value={cam}>
        {S({ children: <><Defs />{children}</> })}
        <Img src={staticFile("img/kertas.jpg")} style={{ position: "absolute", left: -110, top: -190, width: 1300, height: 2300, mixBlendMode: "multiply", opacity: 0.75, transform: `translate(${(135 - cam[0]) * 4 * cam[2] + boil * 1.5}px, ${(240 - cam[1]) * 4 * cam[2] - boil}px) scale(${cam[2]})` }} />
        {S({ blend: "multiply", children: <><rect width={270} height={480} fill={amb} /><Peta s={sinar} id="lm" k={1} /></> })}
        {S({ blend: "screen", children: <><Peta s={sinar} id="bl" k={bloom} />{rim}</> })}
        {depan && S({ children: depan })}
      </CamCtx.Provider>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 50% 46%, transparent 40%, rgba(2,2,6,.72) 112%)" }} />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: redup }} />
    </AbsoluteFill>
  );
};
/** Garis cahaya di tepi boneka. dx>0: tepi kiri menyala; dx<0: tepi kanan. */
export const Rim: React.FC<{ id: string; c?: string; dx?: number; dy?: number; o?: number; pudar?: [number, number]; children: React.ReactNode }> = ({ id, c = BULAN, dx = 2.4, dy = 1.6, o = 0.9, pudar = [300, 390], children }) => (
  <><filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB"><feColorMatrix in="SourceAlpha" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 3 -1.6" result="a" /><feOffset in="a" dx={dx} dy={dy} result="o" /><feComposite in="a" in2="o" operator="out" result="e" /><feFlood floodColor={c} /><feComposite in2="e" operator="in" /><feGaussianBlur stdDeviation=".5" /></filter><linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={pudar[0]} y2={pudar[1]}><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-300} y={-300} width={900} height={1100}><rect x={-300} y={-300} width={900} height={1100} fill={`url(#${id}g)`} /></mask><g mask={`url(#${id}m)`}><g filter={`url(#${id})`} opacity={o}>{children}</g></g></>
);

/* ---------- tokoh ---------- */
type P = Omit<PuppetProps, "top" | "bottom"> & Partial<PuppetProps>;
/** Kain sarung kotak-kotak milik Bapak: penanda utama cerita. */
export const Kotak: React.FC = () => <defs><pattern id="sarung" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#2f6b57" /><path d="M0 3 H12 M3 0 V12" stroke="#e6d9b0" strokeWidth="1.5" /><path d="M0 8.5 H12 M8.5 0 V12" stroke="#7b2b2b" strokeWidth="2.6" opacity=".85" /></pattern></defs>;
const Selempang = <><Kotak /><path d="M-27 -134 Q-18 -143 -8 -140 L30 -84 L24 -66 L12 -70 L-26 -118Z" fill="url(#sarung)" /><path d="M-22 -138 L22 -74 M-27 -126 L16 -70" stroke="#0004" strokeWidth="1.2" fill="none" /></>;
export const SelimutBahu: React.ReactNode = <><Kotak /><path d="M-32 -132 Q-20 -148 0 -144 Q20 -148 32 -132 Q40 -100 38 -66 Q26 -58 12 -64 L4 -126 L-4 -126 L-12 -64 Q-26 -58 -38 -66 Q-40 -100 -32 -132Z" fill="url(#sarung)" /><path d="M-24 -138 Q-28 -100 -26 -64 M24 -138 Q28 -100 26 -64 M-4 -126 L-12 -64 M4 -126 L12 -64" stroke="#0005" strokeWidth="1.2" fill="none" /></>;
export const Arga: React.FC<P & { lampu?: number; kecil?: boolean; selimut?: boolean }> = ({ lampu, kecil, selimut, ...p }) => (
  <Puppet top={kecil ? "#d0a24a" : "#bd6844"} bottom="#3b3f4c" seed="arga" over={selimut ? SelimutBahu : undefined}
    onHead={lampu === undefined ? undefined : <><path d="M-33 -190 Q0 -202 33 -190 V-183 Q0 -195 -33 -183Z" fill="#23252b" />{!p.back && <><rect x={-8} y={-203} width={16} height={12} rx={3} fill="#3a3d45" /><circle cy={-197} r={4.2} fill={lampu > 0.1 ? "#fffbe0" : "#5b5f68"} /></>}</>} {...p} />
);
const Peci = <><path d="M-31 -186 L-27 -216 Q0 -224 27 -216 L31 -186 Q0 -197 -31 -186Z" fill="#17161a" /><path d="M-27 -216 Q0 -209 27 -216" stroke="#fff2" fill="none" /></>;
const Kumis = <path d="M-10 -157 Q-4 -162 0 -158 Q4 -162 10 -157 Q4 -155 0 -156.5 Q-4 -155 -10 -157Z" fill="#8f8a80" />;
export const Bapak: React.FC<P> = (p) => <Puppet top="#75683f" bottom="#3d3a35" skin="#a87146" hairC="#8d887d" seed="bapak" over={p.back ? undefined : Selempang} onHead={<>{Peci}{!p.back && Kumis}</>} {...p} />;
/** Peniru: rupanya Bapak, tapi matanya lubang, senyumnya terlalu lebar, dan tidak punya bayangan. */
export const Peniru: React.FC<P & { senyum?: number; muka?: boolean }> = ({ senyum = 0.4, muka = true, talk = 0, ...p }) => {
  const w = 9 + senyum * 17, d = 2 + senyum * 11 + talk * 5;
  return <Puppet top="#75683f" bottom="#3d3a35" skin="#9d8a70" hairC="#8d887d" seed="peniru" faceless shadow={false} over={p.back ? undefined : Selempang} onHead={<>{Peci}{muka && !p.back && <>
    {[-11.5, 11.5].map((x) => <g key={x}><ellipse cx={x} cy={-174} rx={7} ry={7.6 + senyum * 2} fill="#0b0707" /><circle cx={x} cy={-173} r={1.3} fill="#ffd9a0" /></g>)}{Kumis}
    <path d={`M${-w} ${-155 - senyum * 4} Q0 ${-150 + d} ${w} ${-155 - senyum * 4} Q0 ${-151 + d * 0.15} ${-w} ${-155 - senyum * 4}Z`} fill="#1a0706" />
    {senyum > 0.6 && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-16 + i * 4} ${-154.5 + (4 - Math.abs(i - 4)) * 0.7} l1.7 ${4.4 - Math.abs(i - 4) * 0.5} l1.7 ${-4.4 + Math.abs(i - 4) * 0.5}Z`} fill="#d9cba6" />)}</>}</>} {...p} />;
};
export const Pohon: React.FC<{ x: number; w?: number; c?: string; lean?: number; seed?: string }> = ({ x, w = 26, c = "#1c1f2a", lean = 0, seed = "p" }) => (
  <g transform={`translate(${x} 0) skewX(${lean})`} filter="url(#cut)"><path d={`M${-w / 2} -30 Q${-w / 3} 200 ${-w / 2 - 4} 420 Q${-w} 480 ${-w * 1.3} 520 H${w * 1.3} Q${w} 470 ${w / 2 + 3} 420 Q${w / 3} 200 ${w / 2} -30Z`} fill={c} />
    {[0, 1, 2, 3].map((i) => { const y = 60 + i * 62 + random(seed + i) * 30; const s = i % 2 ? 1 : -1; const l = 40 + random(seed + "l" + i) * 46; return <path key={i} d={`M${s * w * 0.3} ${y} Q${s * l * 0.5} ${y - 8} ${s * l} ${y - 38} Q${s * l * 0.6} ${y - 4} ${s * w * 0.3} ${y + 12}Z M${s * l * 0.6} ${y - 14} l${s * 20} 6 l${-s * 18} 2Z`} fill={c} />; })}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${(random(seed + "k" + i) - 0.5) * w * 0.7} ${40 + i * 84} q3 26 -1 48`} stroke="#0007" strokeWidth="1.4" fill="none" />)}</g>
);
export const Tentengan: React.FC<{ s?: number; on?: number }> = ({ s = 1, on = 1 }) => <g transform="translate(2 34)"><Lamp x={0} y={0} s={s} on={on} /></g>;
