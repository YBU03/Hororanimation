import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Yoga, Ratna, Ruang } from "../tokoh";

export const S10: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#352b20" bloom={0.38} from={[135, 250, 1.04]} to={[148, 246, 1.18]} sinar={[{ x: 165, y: 200, r: 220, c: LAMPU, i: 1 }]}>
      <Par d={0.8}><Ruang lemari={0.14} ayun={osc(t, 3.4, 2)} /></Par><Par><Yoga x={190} y={520} s={1.42} eyes="open" look={[-3, 1]} brow="flat" talk={talk("Yoga")} head={-3} la={[-14, -50]} ra={[14, 50]} /></Par><Par d={1.2}><Ratna back x={36} y={690} s={2.1} head={4 + talk("Ratna") * 2} /></Par>
    </Panggung>
  );
};
