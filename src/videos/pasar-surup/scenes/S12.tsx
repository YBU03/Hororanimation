import React from "react";
import { BigHand, Damar, Ground, Hills, Par, Phone, Sky, Stage, Tx, Wall, osc, useShot } from "../kit";

export const S12: React.FC = () => {
  const { t, f, q, talk } = useShot();
  return (
    <Stage mood="fog" from={[135, 250, 1.06]} to={[136, 248, 1.16]} shake={2}>
      <Par d={0.3}><Sky m="fog" /><Hills m="fog" y={300} /></Par>
      <Par><Phone rot={osc(q, 2.2, 1.6)}><svg viewBox="20 90 230 425" width={170} height={314}><Sky m="fog" /><Hills m="fog" y={270} /><Ground m="fog" y={350} /><Wall x0={0} x1={280} y={446} rows={4} seed="g" />
          <Damar x={135} y={446} s={1.05} mouth="smile" eyes="happy" talk={talk("Damar")} la={[128 + osc(q, 0.5, 9), 26]} ra={[-128 - osc(q, 0.5, 9), -26]} ll={[8, 0]} rl={[-8, 0]} head={osc(q, 0.7, 5)} /></svg>
          {f % 30 < 18 && <circle cx={14} cy={18} r={4.4} fill="#e5322d" />}<Tx x={24} y={22} s={10} c="#fff" a="start">{`REC 00:0${Math.floor(t) + 5}`}</Tx><circle cx={85} cy={290} r={13} fill="none" stroke="#fff" strokeWidth="2.4" /><rect x={79} y={284} width={12} height={12} rx={2} fill="#e5322d" /></Phone>
        <BigHand x={36} y={318} r={24} s={0.9} /><BigHand x={238} y={326} r={-26} s={0.9} /></Par>
    </Stage>
  );
};
