import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Aturan, BOHLAM, Bagas, Pojok } from "../tokoh";

export const S10: React.FC = () => {
  const { q, t } = useShot(); const l = Math.max(0, osc(q, 0.42, 1));
  return (
    <Panggung amb="#38291f" bloom={0.3} from={[135, 252, 1.02]} to={[135, 244, 1.12]} sinar={[{ x: 135, y: 120, r: 330, c: BOHLAM, i: 1, fl: 0.06 }]}>
      <Par d={0.8}><Pojok /></Par><Par><Aturan x={204} y={196} s={0.5} r={3} /><Bagas x={104} y={556} s={1.85} eyes="happy" mouth="open" talk={0.55 + l * 0.45} head={-7 + osc(q, 0.42, 4)} ra={[-118, -30 + osc(t, 0.6, 4)]} /></Par>
    </Panggung>
  );
};
