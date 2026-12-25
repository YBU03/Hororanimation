import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { LAMPU, Langgar, SOSOK, Sosok } from "../tokoh";

export const S12: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.25, c = line(2).a; const tn = t > b; const s = ramp(t, c + 0.1, c + 1); const g = (t > b - 0.1 && t < b) || (t > c + 0.02 && t < c + 0.1) ? 0.05 : 1;
  const A = <Sosok x={135} y={616} s={2.3} back={!tn} senyum={s} look={[0, 0]} mouth="flat" head={tn ? 2 + s * 15 : ramp(t, 0.1, b, 0, 9)} lean={tn ? 0 : 1} />;
  return (
    <Panggung amb="#0c1512" bloom={0.36} shake={s * 3} from={[135, 250, 1]} to={[135, 218, 1.32]} sinar={[{ x: 135, y: 470, r: 330, c: SOSOK, i: (0.3 + s * 0.6) * g, fl: 0.2 }, { x: 60, y: 110, r: 230, c: LAMPU, i: 0.85 * (1 - s) * g }]} rim={<Par><Rim id="r12a" c={SOSOK} dx={-2.4} o={0.6 * g}>{A}</Rim></Par>}>
      <Par d={0.6}><Langgar y={400} nyala={g} /></Par><Par>{A}</Par>
    </Panggung>
  );
};
