import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Langgar, Ustaz } from "../tokoh";

export const S07: React.FC = () => {
  const { talk } = useShot();
  return (
    <Panggung amb="#3a3526" bloom={0.3} from={[135, 252, 1.02]} to={[135, 244, 1.12]} sinar={[{ x: 135, y: 120, r: 330, c: LAMPU, i: 1, fl: 0.06 }]}>
      <Par><Langgar /></Par><Par><Ustaz x={135} y={560} s={1.75} look={[0, 2.6]} brow="flat" talk={talk("Ustaz")} head={2} la={[16, -96]} ra={[-16, 96]} /><g filter="url(#cut)" transform="translate(135 398) rotate(-2)"><path d="M-62 -34 L0 -28 L62 -34 V34 L0 42 L-62 34Z" fill="#efe8d2" /><path d="M0 -28 V42" stroke="#0005" strokeWidth="2" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-52 ${-18 + i * 10} H-10 M12 ${-18 + i * 10} H50`} stroke="#6b5a3f" strokeWidth="1.6" />)}</g></Par>
    </Panggung>
  );
};
