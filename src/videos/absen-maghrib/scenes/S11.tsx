import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Intip, LAMPU, Langgar, SOSOK, Santri, Sila, Sosok, Ustaz } from "../tokoh";

export const S11: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#19212c" bloom={0.34} from={[135, 246, 1]} to={[135, 262, 1.3]} sinar={[{ x: 60, y: 140, r: 250, c: LAMPU, i: 0.75, fl: 0.05 }, { x: 135, y: 330, r: 110, c: SOSOK, i: 0.55 + ramp(t, 1, 3) * 0.4, fl: 0.15 }]} depan={<Intip jeruji />}>
      <Par><Langgar /><Ustaz x={186} y={350} s={0.5} look={[-2, 3]} />{[[62, 0], [208, 1]].map(([x, v]) => <Sila key={v} id={"s11" + v} x={x} y={372} s={0.58} c={v ? "#6b4a34" : "#4d6b50"}>{(p) => <Santri v={v + 1} back {...p} />}</Sila>)}<Sila id="s11d" x={135} y={384} s={0.72}>{(p) => <Sosok {...p} back head={osc(t, 2.4, 2)} />}</Sila></Par>
    </Panggung>
  );
};
