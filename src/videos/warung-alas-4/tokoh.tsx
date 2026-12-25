import React from "react";
import { random } from "remotion";
import { PuppetProps, Puppet, Tx, osc, useShot } from "../pasar-surup/kit";
import { Aturan, Bagas } from "../warung-alas-1/tokoh";

type P = Omit<PuppetProps, "top" | "bottom"> & Partial<PuppetProps>;
/** Cahaya fajar = kebebasan. */
export const FAJAR = "#ffd9a0";
/** Bagas setelah puluhan tahun: jaket sama yang pudar, rambut dan janggut putih, tanpa bayangan. */
export const BagasTua: React.FC<P> = (p) => <Bagas handuk top="#7f4a3c" skin="#a06c46" hairC="#d8d3c6" shadow={false} {...p} onHead={p.back ? undefined : <><path d="M-20 -153 Q-18 -138 -9 -131 Q0 -126 9 -131 Q18 -138 20 -153 Q10 -146 0 -146.5 Q-10 -146 -20 -153Z" fill="#d6d1c3" /><path d="M-12 -158 Q-5 -163 0 -159 Q5 -163 12 -158 Q5 -155 0 -157 Q-5 -155 -12 -158Z" fill="#e2ddd0" /><path d="M-22 -164 q4 5 9 4 M22 -164 q-4 5 -9 4 M-12 -194 Q0 -197 12 -194" stroke="#0005" strokeWidth="1.3" fill="none" />{(p.talk ?? 0) > 0.1 && <ellipse cy={-150} rx={5.4} ry={1.2 + (p.talk ?? 0) * 4.4} fill="#4d1512" />}</>} />;
/** Anak muda pencari kerja, penjaga berikutnya. */
export const Pemuda: React.FC<P> = (p) => <Puppet top="#3f7a86" bottom="#4a3f36" skin="#b98253" pack="#8a6a3a" seed="muda" {...p} />;
/** Mbah Karso waktu muda, hanya di kilas balik. */
export const KarsoMuda: React.FC<P> = (p) => <Puppet top="#54443a" bottom="#2f2a27" kind="lurik" skin="#98663f" seed="kmuda" {...p} />;
/** Bayangan boneka di dinding: anak digambar jadi siluet hitam. */
export const Siluet: React.FC<{ dx?: number; dy?: number; s?: number; o?: number; b?: number; children: React.ReactNode }> = ({ dx = 0, dy = 0, s = 1, o = 0.6, b = 1.6, children }) => <g transform={`translate(${dx} ${dy}) scale(${s})`} opacity={o} style={{ filter: `brightness(0) blur(${b}px)` }}>{children}</g>;
/** Daun kering, pengganti uang. */
export const Daun: React.FC<{ x: number; y: number; s?: number; r?: number; v?: number; opacity?: number }> = ({ x, y, s = 1, r = 0, v = 0, opacity }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={opacity} filter="url(#sh)"><path d="M-26 2 Q-14 -15 6 -12 Q20 -10 28 0 Q18 12 2 12 Q-16 13 -26 2Z" fill={["#8a5a2c", "#6e4522", "#a06a30", "#5c3b20"][v % 4]} /><path d="M-32 4 L24 0 M-12 2 L-4 -9 M0 1 L9 -8 M-10 3 L-2 10 M3 2 L11 9" stroke="#2c1a0d" strokeWidth="1.4" fill="none" opacity=".7" /></g>;
export const TumpukDaun: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 16 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({ length: n }, (_, i) => <Daun key={i} v={i} x={(random("dx" + i) - 0.5) * 74} y={8 - i * 1.6 + random("dy" + i) * 8} r={random("dr" + i) * 360} s={0.75 + random("ds" + i) * 0.3} />)}</g>;
const KRTAS = "M-102 99 L-84 97.5 L-66 99 L-48 97.5 L-26 98 L-23 82 L-8 84 L20 81 L52 84 L80 80 L104 83 L108 148 L-100 152Z";
/** Sobekan aturan tujuh; koordinat sama dengan kertas Aturan supaya pas saat disatukan. */
export const Sobekan: React.FC = () => <g><path filter="url(#cut)" d={KRTAS} fill="#dccba0" /><Tx x={-21} y={94} s={9} w={700} c="#2a1a10" a="start">ambil lebih,</Tx><Tx x={-74} y={116} s={9} w={700} c="#2a1a10" a="start">menggantikan yang jaga.</Tx></g>;
/** Aturan lengkap: k 0..1 = sobekan masuk ke tempatnya. */
export const AturanUtuh: React.FC<{ x: number; y: number; s?: number; r?: number; k?: number; tanda?: number }> = ({ x, y, s = 1, r = 0, k = 1, tanda = 0 }) => <g><Aturan x={x} y={y} s={s} r={r} /><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><g transform={`translate(${(1 - k) * 90} ${(1 - k) * 120}) rotate(${(1 - k) * 24})`}><Sobekan />{tanda > 0 && <path d={`M-94 ${100} H${-94 + 188 * tanda} M-78 121 H${-78 + 118 * tanda}`} stroke="#b03224" strokeWidth="2" fill="none" />}</g></g></g>;
/** Bayangan panjang di tanah, mengikuti kaki. */
export const Jatuh: React.FC<{ x: number; y: number; w?: number; l?: number; o?: number }> = ({ x, y, w = 40, l = 150, o = 0.6 }) => { const { q } = useShot(); return <path d={`M${x - w * 0.3} ${y} L${x + w * 0.3} ${y} Q${x + w * 0.9 + osc(q, 2, 2)} ${y + l * 0.55} ${x + w * 0.75} ${y + l * 0.72} Q${x + w * 0.62} ${y + l} ${x + w * 0.2} ${y + l} Q${x - w * 0.3} ${y + l * 0.98} ${x - w * 0.3} ${y + l * 0.74} Q${x - w * 0.6} ${y + l * 0.55} ${x - w * 0.3} ${y}Z`} fill="#05040a" opacity={o} filter="url(#blurS)" />; };
