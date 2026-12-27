import React from "react";
import { Puppet, Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { TKP, Yoga, Ratna, Cucian } from "../tokoh";

export const S02: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.1, 1.5);
  return (
    <Panggung amb="#22313c" bloom={0.4 + k * 0.1} from={[135, 262, 1.02]} to={[172, 250, 1.42]} sinar={[{ x: 112, y: 300, r: 100 + k * 190, c: "#dff0ff", i: 0.35 + k * 0.6 }, { x: 205, y: 280, r: 150, c: TKP, i: 0.8 }]}>
      <Par><Cucian motor={false} buka={k * 0.94} /><g opacity={k}><Ratna x={84} y={396} s={0.86} ll={[4, 0]} /><Puppet x={146} y={394} s={0.82} top="#8d7450" bottom="#40342a" hair="short" seed="pol" /></g></Par><Par d={1.1}><Yoga x={206} y={474} s={1.24} eyes="open" look={[0, 0]} brow="flat" mouth="flat" la={[4, 2]} ra={[-4, -2]} /></Par>
    </Panggung>
  );
};
