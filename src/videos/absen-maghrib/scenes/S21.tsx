import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Dimas, Langgar, Rehal, Santri, Sila } from "../tokoh";

export const S21: React.FC = () => {
  const { q } = useShot();
  return (
    <Panggung amb="#7d7358" bloom={0.26} from={[135, 262, 1.02]} to={[118, 272, 1.16]} sinar={[{ x: 135, y: 130, r: 380, c: "#ffe3a8", i: 1 }]}>
      <Par><Langgar malam="#7a3a2c" />{[[22, 1], [78, 2], [250, 0]].map(([x, v]) => <Sila key={v} id={"s21" + v} x={x} y={366} s={0.6} c={["#6b4a34", "#4d6b50", "#6a5470"][v]}>{(p) => <Santri v={v} mouth="smile" look={[0, 3]} {...p} />}</Sila>)}<Sila id="s21d" x={112} y={432} s={1.02}>{(p) => <Dimas {...p} mouth="smile" look={[0, 3.4]} head={3 + osc(q, 2, 1)} la={[24, -70]} ra={[-24, 70]} />}</Sila><Rehal x={112} y={446} s={1.05} /><g><ellipse cx={214} cy={434} rx={40} ry={9} fill="#7a4a3a" filter="url(#sh)" /></g></Par>
    </Panggung>
  );
};
