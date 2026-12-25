import React from "react";
import { Fog, Hills, Lamp, Par, Stone, Sky, osc, useShot, walk } from "../../pasar-surup/kit";
import { API, Arga, BULAN, Panggung, Peniru, Rim } from "../cahaya";

export const S13: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 0.9, 20);
  return (
    <Panggung amb="#0e1430" bloom={0.42} from={[130, 262, 1.02]} to={[140, 268, 1.1]} sinar={[{ x: 226, y: 334, r: 175, c: API, i: 1, fl: 0.14 }, { x: 40, y: 80, r: 200, c: BULAN, i: 0.45 }]} depan={<Fog alas y={432} o={0.55} c="#8a99c6" n={12} />}
      rim={<Par><Rim id="r13" c="#ffb468" dx={-1.6} o={0.45}><Arga x={62 + t * 12} y={420 + w.bob} s={0.8} lampu={0} ll={w.ll} rl={w.rl} /></Rim></Par>}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" y={296} /><Fog y={330} o={0.5} c="#7f93c8" /><Par><path d="M-60 424 H128 L140 440 L132 470 L144 560 H-60Z" fill="#4c5170" filter="url(#sh)" /><path d="M-60 424 H128 L138 436 H-60Z" fill="#6a7196" />
        <Arga x={62 + t * 12} y={420 + w.bob} s={0.8} lampu={0} pack="#3f5a45" look={[3.4, 0]} brow="sad" ll={w.ll} rl={w.rl} la={[14, 10]} ra={[-52, -16]} />{[0, 1, 2, 3, 4].map((i) => { const f = Math.max(0, t - 0.55 - i * 0.09); return <Stone key={i} seed={"kr" + i} x={134 + i * 3 + f * (8 + i * 4)} y={432 + f * f * 210} w={9 - i} h={7} r={f * 200} />; })}<Peniru x={210} y={418} s={0.86} senyum={0.3} ra={[8, 4]} la={[62, 14]} /><Lamp x={166} y={344 + osc(q, 2.8, 2)} s={0.8} /></Par>
    </Panggung>
  );
};
