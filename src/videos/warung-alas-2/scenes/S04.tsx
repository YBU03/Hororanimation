import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Gelas, PUCAT, Pojok } from "../../warung-alas-1/tokoh";
import { Meja, Tirai } from "../tokoh";

export const S04: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const y = ramp(t, 0, line(0).b, 60, 288) + ramp(t, b, b + 1.2, 0, 26);
  return (
    <Panggung amb="#141730" bloom={0.32} from={[135, 262, 1.02]} to={[135, 236, 1.2]} sinar={[{ x: 30, y: 230, r: 220, c: BOHLAM, i: 0.85, fl: 0.1 }, { x: 160, y: 60, r: 250, c: PUCAT, i: 0.55 }]} depan={<Par d={1.5}><Tirai x={250} y={ramp(t, b, b + 1.6, -60, 250)} w={74} n={12} /></Par>}>
      <Par d={0.6}><Pojok /></Par><Par><Meja y={352} /><Gelas x={135} y={350} s={2.4} /><Tirai x={135} y={y} w={34 + ramp(t, 0.2, 2.6) * 54} n={18} />{t > b && Array.from({ length: 12 }, (_, i) => { const k = ramp(t, b + i * 0.08, b + i * 0.08 + 0.7); return <path key={i} d={`M${112 + i * 4} 306 q${(i - 5.5) * 7 * k} 14 ${(i - 5.5) * 13 * k} ${46 + (i % 3) * 5} q${(i - 5.5) * 5} ${8 * k} ${(i - 5.5) * 9 * k} ${34 * k}`} stroke="#0b090d" strokeWidth="3.2" fill="none" strokeLinecap="round" opacity={k} />; })}</Par>
    </Panggung>
  );
};
