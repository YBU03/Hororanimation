import React from "react";
import { Fog, Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Bangku, Gelas, Hutan, Warung } from "../../warung-alas-1/tokoh";
import { AYU, Ayu } from "../tokoh";

export const S20: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.1;
  if (t < b) return (
    <Panggung amb="#1c1a30" bloom={0.36} from={[135, 262, 1.04]} to={[135, 262, 1.1]} sinar={[{ x: 135, y: 200, r: 250, c: BOHLAM, i: 0.95, fl: 0.05 }]} depan={<Fog y={452} o={0.24} c="#b7a8d8" alas />}>
      <Hutan jalan /><Par><Warung isi={<Bagas x={120} y={420} s={0.86} eyes="wide" noBlink brow="sad" />} /><Bangku x={176} y={410} /><g opacity={1 - ramp(t, 0, 0.6)} filter="url(#blurS)"><Ayu x={178} y={450} s={0.9} back /></g></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#231d28" bloom={0.32} from={[140, 340, 1.4]} to={[146, 350, 1.55]} sinar={[{ x: 110, y: 260, r: 230, c: BOHLAM, i: 0.95 }, { x: 214, y: 370, r: 90, c: AYU, i: 0.5 }]}>
      <Par><rect x={-100} y={-100} width={500} height={420} fill="#33241c" /><path d="M-110 300 H380 V600 H-110Z" fill="#8f6239" />{[346, 398].map((y) => <path key={y} d={`M-80 ${y} H350`} stroke="#0003" strokeWidth="2" />)}<Gelas x={92} y={362} s={1.6} isi={0} /><g filter="url(#sh)">{[[150, 360], [168, 369], [186, 358]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx={13} ry={7} fill="#c9a86a" /><ellipse cx={x} cy={y - 1.5} rx={10} ry={5} fill="none" stroke="#8a6a34" strokeWidth="1.2" /></g>)}</g>{[[206, 384], [222, 376], [126, 384]].map(([x, y], j) => <g key={j} transform={`translate(${x} ${y}) scale(1.4 .9) rotate(${j * 40})`}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cy={-4} rx={2.6} ry={4} transform={`rotate(${r})`} fill="#fbf7ea" />)}<circle r={2} fill="#e2b84a" /></g>)}</Par>
    </Panggung>
  );
};
