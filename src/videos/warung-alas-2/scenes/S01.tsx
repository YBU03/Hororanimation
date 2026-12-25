import React from "react";
import { Fog, Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Hutan, PUCAT, Warung } from "../../warung-alas-1/tokoh";

export const S01: React.FC = () => {
  const { t, q } = useShot(); const k = ramp(t, 0, 0.5);
  return (
    <Panggung amb="#121a40" bloom={0.44} from={[160, 96, 1.95]} to={[135, 236, 1.06]} ease={(n) => (n < 0.22 ? 0 : ((n - 0.22) / 0.78) ** 0.8)} sinar={[{ x: 135, y: 236, r: 180, c: BOHLAM, i: 0.95, fl: 0.08 }, { x: 180, y: 50, r: 210, c: PUCAT, i: 0.6 + k * 0.3 }]} depan={<Fog y={452} o={0.22} c="#7f8fc4" alas />}>
      <Hutan /><Par d={0.6}><circle cx={186} cy={44} r={38} fill="#eaf0ff" /></Par><Par>
        <g transform="translate(176 96)" filter="url(#cut)"><path d={`M-38 6 Q-44 -38 -20 -52 Q10 -60 24 -38 Q36 -10 ${40 + osc(q, 2.4, 3)} 8Z`} fill="#d9dbe6" /><path d="M-26 -30 Q-42 -14 -40 12 L-34 13 Q-30 -8 -18 -20Z" fill="#c9ccd2" /><g transform={`rotate(${osc(q, 0.5, 5)} -10 -50)`}><path d="M-30 -58 Q-30 -88 -8 -88 Q14 -88 14 -58 Q12 -36 -8 -34 Q-28 -36 -30 -58Z" fill="#c9ccd2" /><path d={`M-32 -56 Q-36 -94 -8 -94 Q22 -92 20 -56 Q30 -20 ${26 + osc(q, 2.4, 4)} 12 L16 -4 L10 10 Q14 -40 4 -70 Q-14 -72 -22 -62 Q-28 -30 ${-26 + osc(q, 2.4, 3)} 4 L-34 -10Z`} fill="#0b090d" />{[-17, 1].map((x, i) => <g key={x}><path d={`M${x - 6} -62 Q${x} -73 ${x + 6} -64 Q${x + 5} -53 ${x} -52 Q${x - 7} -54 ${x - 6} -62Z`} fill="#070508" /><path d={`M${x + (i ? 2 : -2)} -54 v13`} stroke="#070508" strokeWidth="1.8" /><circle cx={x} cy={-61} r={1.1} fill="#fff" /></g>)}<path d={`M-25 -50 Q-8 -42 9 -51 Q6 ${-34 + osc(q, 0.4, 4)} -8 ${-31 + osc(q, 0.4, 4)} Q-22 ${-34 + osc(q, 0.4, 4)} -25 -50Z`} fill="#12060a" /><path d="M-22 -48 L-19 -43 L-16 -46 L-13 -41 L-9 -45 L-5 -41 L-1 -45 L2 -42 L6 -49" stroke="#d8cfb8" strokeWidth="1.5" fill="none" /></g></g>
        <Warung isi={<Bagas x={120} y={420} s={0.86} eyes="wide" noBlink brow="sad" look={[0, -1]} />} /></Par>
    </Panggung>
  );
};
