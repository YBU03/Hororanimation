import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Arwah, HPB, Kabin, MATI } from "../tokoh";

export const S07: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).b - 0.1; const k = ramp(t, h, h + 0.12);
  return (
    <Panggung amb="#141f28" bloom={0.36} shake={t > h && t < h + 0.3 ? 8 : 0.8} from={[135, 250, 1.06]} to={[135, 238, 1.26]} sinar={[{ x: 60, y: 420, r: 200, c: HPB, i: 0.9 }, { x: 210, y: 420, r: 200, c: HPB, i: 0.9 }, { x: 135, y: 150, r: 190, c: MATI, i: 0.35 + k * 0.4 }]}>
      <Par d={0.7}><Kabin /></Par><Par><Arwah v={0} x={48} y={530} s={1.55} mata={k} head={k ? 4 : 12} look={[2, 0]} /><Arwah v={3} x={222} y={530} s={1.55} mata={k} head={k ? -4 : -11} look={[-2, 0]} /><Arwah v={1} x={135} y={582} s={1.72} mata={k} head={k ? 0 : 8} /></Par>
    </Panggung>
  );
};
