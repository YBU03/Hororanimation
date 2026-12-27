import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Yoga, Ratna, Ruang, Meja } from "../tokoh";

export const S08: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#3a2f22" bloom={0.4} from={[135, 252, 1.02]} to={[135, 250, 1.13]} sinar={[{ x: 135, y: 190, r: 230, c: LAMPU, i: 1 }, { x: 135, y: 420, r: 200, c: LAMPU, i: 0.45 }]}>
      <Par><Ruang lemari={0.12} ayun={osc(t, 3.4, 2)} /></Par><Par d={1.08}><Ratna x={56} y={478} s={1.14} eyes="open" look={[3, 0]} head={5} talk={talk("Ratna")} la={[-14, -50]} ra={[14, 50]} /><Yoga x={214} y={478} s={1.14} eyes="half" look={[-2, 2]} head={-4} la={[-14, -50]} ra={[14, 50]} /><Meja /></Par>
    </Panggung>
  );
};
