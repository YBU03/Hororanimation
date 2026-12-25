import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Langgar, SOSOK, Santri, Sila, Sosok, Ustaz } from "../tokoh";

export const S02: React.FC = () => {
  const { t, line } = useShot(); const a = line(1).a; const up = ramp(t, line(0).a + 0.7, line(0).a + 1); const n = t > a + 0.3; const g = t > a + 0.2 && t < a + 0.32 ? 0 : 1; const k = n ? 1 : 0;
  return (
    <Panggung amb="#1a2130" bloom={0.38} shake={n ? 2.2 : 0} from={[135, 262, 1.02]} to={[135, 292, 1.5]} sinar={[{ x: 135, y: 130, r: 330, c: k ? SOSOK : LAMPU, i: (k ? 0.6 : 0.95) * g, fl: k ? 0.35 : 0.04 }, { x: 135, y: 330, r: 100, c: SOSOK, i: k * g }]}>
      <Par><Langgar nyala={g} /><Ustaz x={194} y={366} s={0.62} look={[-2, 3]} head={3} />{[[30, 0], [240, 1]].map(([x, v]) => <Sila key={v} id={"s2" + v} x={x} y={416} s={0.86} c={v ? "#6b4a34" : "#4d6b50"}>{(p) => <Santri v={v + 1} back {...p} />}</Sila>)}
        <Sila id="s2d" x={135} y={424} s={0.92}>{(p) => <Sosok {...p} back={!n} senyum={k} look={[0, 0]} ra={[-up * 172, -8]} head={n ? 9 : 0} />}</Sila></Par>
    </Panggung>
  );
};
