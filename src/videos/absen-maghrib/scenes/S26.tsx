import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Dimas, LAMPU, Langgar, SOSOK, Santri, Sila, Sosok } from "../tokoh";

export const S26: React.FC = () => {
  const { t, dur, line } = useShot(); const c = line(0).a + 1.65; const n = t > c; const g = t > c - 0.12 && t < c ? 0 : 1; const k = n ? 1 : 0;
  return (
    <Panggung amb="#121a20" bloom={0.38} shake={k * 3} redup={ramp(t, dur - 0.32, dur - 0.26)} from={[135, 262, 1]} to={[135, 284, 1.42]} sinar={[{ x: 135, y: 130, r: 330, c: k ? SOSOK : LAMPU, i: (k ? 0.75 : 0.9) * g, fl: k ? 0.3 : 0.05 }, { x: 135, y: 360, r: 190, c: SOSOK, i: k * 0.7 * g }]}>
      <Par><Langgar nyala={g} />{[[40, 0], [104, 1], [168, 2], [232, 3]].map(([x, v]) => <Sila key={v} id={"s26" + v} x={x} y={374} s={0.66} c={["#6b4a34", "#4d6b50", "#6a5470", "#7a5a3a"][v]}>{(p) => n ? <Sosok raka={v % 2 === 0} {...p} senyum={1} head={(v % 2 ? 1 : -1) * 11} /> : <Santri v={v} back {...p} />}</Sila>)}
        <Sila id="s26r" x={196} y={430} s={0.98} c="#5a4634" c2="#2a1c12">{(p) => <Sosok raka {...p} back={!n} senyum={k} head={n ? 10 : 0} />}</Sila><Sila id="s26d" x={76} y={430} s={0.98}>{(p) => <Dimas back {...p} />}</Sila></Par>
    </Panggung>
  );
};
