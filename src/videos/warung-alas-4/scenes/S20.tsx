import React from "react";
import { Par, osc, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan, PUCAT, SENJA } from "../../warung-alas-1/tokoh";
import { BagasTua, Jatuh, Pemuda } from "../tokoh";

export const S20: React.FC = () => {
  const { t, q, line } = useShot(); const b = line(1).a - 0.12; const w = walk(q, 2, 34); const k = ramp(t, b + 0.3, b + 0.9);
  if (t < b) return (
    <Panggung amb="#3a2432" bloom={0.36} from={[135, 262, 1.04]} to={[140, 280, 1.16]} sinar={[{ x: 136, y: 320, r: 250, c: SENJA, i: 0.95 }, { x: 40, y: 470, r: 160, c: BOHLAM, i: 0.7 }]} depan={<Par d={1.5}><Pohon x={-20} w={56} c="#07050a" seed="m4" /></Par>}>
      <Hutan m="dusk" jalan /><Par d={0.8}><BagasTua back x={146 + osc(t, 3, 3)} y={458 - t * 16 + w.bob} s={0.9 - t * 0.12} ll={w.ll} rl={w.rl} la={w.la} ra={w.ra} /></Par><Par d={1.15}><Pemuda x={66} y={600} s={1.4} back head={6} /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#4a2e34" bloom={0.36} from={[135, 330, 1.2]} to={[135, 346, 1.36]} sinar={[{ x: 135, y: 260, r: 260, c: SENJA, i: 1 }, { x: 190, y: 400, r: 150, c: PUCAT, i: k * 0.6 }]}>
      <Par><rect x={-200} y={-200} width={700} height={900} fill="#8a6a48" />{[240, 296, 372, 470].map((y, i) => <path key={y} d={`M-200 ${y} q160 ${10 + i * 3} 340 0 q160 -12 340 4`} stroke="#5a4028" strokeWidth="3" fill="none" opacity=".5" />)}<Jatuh x={66} y={330} w={50} l={170} o={0.8} /><Pemuda back x={66} y={332} s={1.5} shadow={false} /><BagasTua back x={196} y={332 + walk(q, 1.6, 26).bob} s={1.5} ll={walk(q, 1.6, 26).ll} rl={walk(q, 1.6, 26).rl} /></Par>
    </Panggung>
  );
};
