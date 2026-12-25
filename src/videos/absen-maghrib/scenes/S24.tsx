import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Langgar, SOSOK } from "../tokoh";

export const S24: React.FC = () => {
  const { t, line } = useShot(); const e = line(0).b; const g = t > e + 0.35 && Math.floor(t * 12) % 3 === 0 ? 0.25 : 1; const p = ramp(t, e + 0.75, e + 1.15);
  return (
    <Panggung amb="#181d28" bloom={0.32} from={[135, 262, 1.02]} to={[135, 296, 1.35]} sinar={[{ x: 135, y: 120, r: 290, c: LAMPU, i: 0.75 * g * (1 - p * 0.4) }, { x: 135, y: 400, r: 130, c: SOSOK, i: p * 0.75 }]}>
      <Par><Langgar y={300} nyala={g} /><ellipse cx={135} cy={410} rx={92} ry={24} fill="#8a4a3a" filter="url(#sh)" /><ellipse cx={135} cy={408} rx={74} ry={17} fill="none" stroke="#e0c08a" strokeWidth="2" strokeDasharray="6 4" /><g opacity={0.85 * p}><ellipse cx={135} cy={408} rx={46 * p + 8} ry={12} fill="#1c0d0a" /></g></Par>
    </Panggung>
  );
};
