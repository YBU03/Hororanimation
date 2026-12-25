import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Dimas, Langgar, Ustaz } from "../tokoh";

export const S22: React.FC = () => {
  const { t, talk, line } = useShot(); const a = line(1).a; const k = ramp(t, a - 0.1, a + 0.2);
  if (t < a - 0.15) return (
    <Panggung amb="#6d6448" bloom={0.26} from={[135, 252, 1.04]} to={[135, 246, 1.08]} sinar={[{ x: 135, y: 120, r: 350, c: "#ffe3a8", i: 1 }]}><Par><Langgar malam="#4a2a3a" /><Ustaz x={135} y={560} s={1.75} look={[-1, 2]} mouth="smile" talk={talk("Ustaz")} la={[16, -96]} ra={[-16, 96]} /><g filter="url(#cut)" transform="translate(135 398)"><path d="M-62 -34 L0 -28 L62 -34 V34 L0 42 L-62 34Z" fill="#efe8d2" /><path d="M0 -28 V42" stroke="#0005" strokeWidth="2" /></g></Par></Panggung>
  );
  return (
    <Panggung amb="#6d6448" bloom={0.26} from={[135, 254, 1.02]} to={[135, 246, 1.1]} sinar={[{ x: 135, y: 120, r: 350, c: "#ffe3a8", i: 1 }]}>
      <Par d={0.6}><Langgar y={380} malam="#4a2a3a" /></Par><Par><Dimas x={135} y={566} s={1.95} eyes="open" mouth="smile" talk={talk("Dimas")} look={[1, -2]} ra={[-k * 168, -6]} /></Par>
    </Panggung>
  );
};
