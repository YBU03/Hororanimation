import React from "react";
import { Fog, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Laras, Kebun, Tumpukan } from "../tokoh";

export const S26: React.FC = () => {
  const { t, dur } = useShot(); const g = osc(t, 0.44, 1); const k = t / dur;
  return (
    <Panggung amb="#171f3c" bloom={0.38} shake={0.8} from={[135, 262, 1.06]} to={[135, 296, 1.32]} sinar={[{ x: 135, y: 320, r: 190, c: BULAN, i: 1 }]} depan={<Fog y={460} o={0.22} c="#8ea0d8" alas />}>
      <Par><Kebun /><Laras x={135} y={446} s={1.24} eyes="closed" noBlink brow="sad" mouth="open" head={g * 4 + 3} la={[-14 - g * 16, -30]} ra={[14 - g * 16, 30]} /><Tumpukan x={135} y={446} s={1.3} bongkar={k} />{Array.from({ length: 12 }, (_, i) => { const u = (t * 1.3 + i / 12) % 1; const e = i % 2 ? 1 : -1; return <path key={i} d="M0 0 Q9 -6 21 1 Q9 6 0 0Z" fill="#a08a3e" transform={`translate(${135 + e * (20 + u * 110)} ${410 - Math.sin(u * Math.PI) * 90 + u * 40}) rotate(${u * 400 * e})`} opacity={1 - u * 0.5} />; })}</Par>
    </Panggung>
  );
};
