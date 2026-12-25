import React from "react";
import { Fog, Ground, Hills, Par, Sky, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BambuDepan, LAMPU, LanggarLuar, SENJA, Santri } from "../tokoh";

export const S01: React.FC = () => {
  const { t, dur } = useShot(); const fl = t > dur - 0.55 && Math.floor(t * 14) % 2 ? 0.2 : 1;
  return (
    <Panggung amb="#2c2140" bloom={0.42} from={[135, 262, 1]} to={[150, 300, 1.5]} sinar={[{ x: 40, y: 250, r: 230, c: SENJA, i: 0.9 }, { x: 150, y: 350, r: 120, c: LAMPU, i: fl, fl: 0.08 }]} depan={<><Fog y={432} o={0.2} c="#8b86b8" alas /><BambuDepan /></>}>
      <Par d={0.1}><Sky m="dusk" /></Par><Hills m="dusk" y={300} /><Par d={0.8}><Ground m="dusk" y={372} /></Par><Par><LanggarLuar x={150} y={392} s={1.08} on={fl} /><path d="M130 400 H170 L214 560 H70Z" fill="#7d5a3a" opacity=".7" />{[[84, 420, 0.42, 1], [66, 428, 0.44, 2]].map(([x, y, s, v]) => { const w = walk(t + v * 0.3, 1.1, 18); return <Santri key={v} back v={v} x={x + t * 9} y={y + w.bob} s={s} ll={w.ll} rl={w.rl} la={w.la} ra={w.ra} />; })}</Par>
    </Panggung>
  );
};
