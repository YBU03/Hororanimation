import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Yoga, Ruang, Tetes } from "../tokoh";

export const S21: React.FC = () => {
  const { t, talk, line } = useShot(); const k = ramp(t, line(0).b, line(0).b + 0.7);
  return (
    <Panggung amb="#2e251c" bloom={0.38} from={[135, 246, 1.08]} to={[135, 234, 1.3]} sinar={[{ x: 120, y: 190, r: 220, c: LAMPU, i: 1 }, { x: 240, y: 300, r: 150, c: "#ff9a5a", i: 0.45 }]}>
      <Par d={0.7}><Ruang lemari={0.16} /></Par><Par><Yoga x={135} y={590} s={1.95} eyes="open" brow="sad" mouth={k > 0.4 ? "smile" : "flat"} look={[0, 0]} talk={talk("Yoga")} head={3 + k * 3} /><Tetes x={108} y={258 + ramp(t, 0.6, 3.4) * 34} s={1.4} o={ramp(t, 0.5, 0.8)} /><Tetes x={162} y={258 + ramp(t, 1.7, 3.6) * 30} s={1.4} o={ramp(t, 1.6, 1.9)} /></Par>
    </Panggung>
  );
};
