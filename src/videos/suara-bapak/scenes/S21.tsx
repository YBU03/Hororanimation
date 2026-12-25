import React from "react";
import { Fog, Hills, Par, Sar, Sky, Sun, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Arga, PAGI, Panggung } from "../cahaya";

export const S21: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 1, 16);
  return (
    <Panggung amb="#8d93a8" bloom={0.3} from={[104, 236, 1.75]} to={[135, 252, 1]} redup={1 - ramp(t, 0, 0.5)} sinar={[{ x: 222, y: 120, r: 330, c: PAGI, i: 1 }, { x: 110, y: 230, r: 180, c: "#ffe2b0", i: 0.6 }]} depan={<Fog alas y={452} o={0.7} c="#e6ebf2" n={12} />}>
      <Par d={0.1}><Sky m="day" /><Sun x={222} y={120} c="#fff6d8" r={24} /></Par><Hills m="fog" y={330} /><Fog y={350} o={0.8} n={10} />
      <Par><path d="M-80 262 L132 258 L146 270 L136 300 L148 350 L128 420 L142 560 H-80Z" fill="#6a665c" filter="url(#cut)" /><path d="M-80 262 L132 258 L146 270 L100 280 L-80 284Z" fill="#6f8358" /><path d="M60 300 L70 380 M104 290 L96 350 L106 430 M20 300 L30 420" stroke="#0004" strokeWidth="2" fill="none" />
        <Arga x={119} y={276} s={0.42} selimut eyes="closed" noBlink head={6} ll={[74, -128]} rl={[-74, 128]} la={[14, -40]} ra={[-14, 40]} shadow={false} />
        {[0, 1].map((i) => <Sar key={i} x={16 + i * 32 + t * 5} y={266 + w.bob * 0.3} s={0.4} ll={i ? w.rl : w.ll} rl={i ? w.ll : w.rl} ra={[-70, -10]} look={[3, 0]} brow="up" mouth="open" seed={"s" + i} />)}</Par>
    </Panggung>
  );
};
