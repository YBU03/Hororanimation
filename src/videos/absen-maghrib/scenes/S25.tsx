import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { Dimas, LAMPU, Langgar, SOSOK, Sila, Sosok } from "../tokoh";

export const S25: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 0.3; const k = ramp(t, a, a + 0.25); const l = ramp(t, a + 0.35, a + 0.8);
  const D = <Dimas x={84} y={600} s={2.1} eyes="wide" noBlink brow="up" mouth="flat" look={[k * 1 + l * 3.8, 0]} head={osc(t, 0.16, k * 0.8)} />;
  return (
    <Panggung amb="#10181a" bloom={0.34} from={[120, 252, 1.02]} to={[146, 238, 1.16]} sinar={[{ x: 40, y: 140, r: 230, c: LAMPU, i: 0.85 - k * 0.45 }, { x: 226, y: 300, r: 170, c: SOSOK, i: k, fl: 0.2 }]} rim={<Par><Rim id="r25" c={SOSOK} dx={-2.4} o={k * 0.8}>{D}</Rim></Par>}>
      <Par d={0.7}><Langgar y={390} /></Par><Par d={0.9}><g opacity={k}><Sila id="s25" x={222} y={420} s={1.12} c="#5a4634" c2="#2a1c12">{(p) => <Sosok raka {...p} senyum={0.15 + l * 0.85} look={[0, 0]} head={-4 - l * 10} ra={[-168, -6]} />}</Sila></g></Par><Par>{D}</Par>
    </Panggung>
  );
};
