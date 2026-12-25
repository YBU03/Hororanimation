import React from "react";
import { Bayu, Hills, Live, Par, Stage, osc, useShot } from "../kit";

export const S34: React.FC = () => {
  const { t, q, talk } = useShot();
  return (
    <Stage mood="day" from={[135, 250, 1.06]} to={[135, 246, 1.14]} shake={1.6} tint={0.05}>
      <rect x={-100} y={-100} width={500} height={700} fill="#5d6a58" /><Par d={0.4}><Hills m="day" y={330} /></Par><Par><Live q={q} t={t} n={48 + Math.floor(t * 2)}><Bayu x={135 + osc(q, 2.4, 3)} y={552 + osc(q, 0.9, 3)} s={1.72} pack="#36435c" mouth="smile" brow="up" talk={talk("Bayu")} head={osc(q, 1.4, 6)} ra={[-150, -10]} /></Live></Par>
    </Stage>
  );
};
