import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Dimas, LAMPU, Langgar, Santri, Sila } from "../tokoh";

export const S23: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 0.9, line(0).a + 2);
  return (
    <Panggung amb="#2a2a30" bloom={0.3} from={[128, 262, 1.02]} to={[190, 300, 1.4]} sinar={[{ x: 90, y: 160, r: 280, c: LAMPU, i: 1 - k * 0.45 }, { x: 206, y: 390, r: 110, c: "#cfe0ff", i: k * 0.8 }]}>
      <Par><Langgar /><Sila id="s23a" x={24} y={372} s={0.62} c="#4d6b50">{(p) => <Santri v={2} {...p} look={[0, 3]} />}</Sila><Sila id="s23d" x={98} y={424} s={0.96}>{(p) => <Dimas {...p} look={[ramp(t, 0.5, 1, 0, 4.4), 1]} head={ramp(t, 0.5, 1, 0, 7)} brow="sad" />}</Sila><ellipse cx={210} cy={424} rx={46} ry={11} fill="#8a4a3a" filter="url(#sh)" /><ellipse cx={210} cy={423} rx={36} ry={7.5} fill="none" stroke="#e0c08a" strokeWidth="1.4" strokeDasharray="4 3" /></Par>
    </Panggung>
  );
};
