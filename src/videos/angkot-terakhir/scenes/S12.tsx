import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { HPB, Kabin, LayarHP } from "../tokoh";

export const S12: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const k = ramp(t, b, b + 1.2); const g = osc(t, 0.07, 1.6);
  return (
    <Panggung amb="#121a2a" bloom={0.42} shake={0.8} from={[135, 236, 1.04]} to={[146, 190, 1.42]} sinar={[{ x: 135, y: 200, r: 220 - k * 40, c: HPB, i: 0.95 }, { x: 170, y: 100, r: 70, c: "#ff5a48", i: k * 0.8 }]}>
      <Par d={0.6}><Kabin bangku={false} /></Par><Par><LayarHP x={135 + g} y={222} s={1.18} r={-2 + g * 0.5} nama="Ibu" bat={1} />{k > 0 && <ellipse cx={169} cy={91} rx={32} ry={12} fill="none" stroke="#ff5a48" strokeWidth="2.6" strokeDasharray={`${k * 150} 200`} transform="rotate(-3 169 91)" />}</Par>
    </Panggung>
  );
};
