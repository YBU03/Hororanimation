import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { RACUN, Peniru, Kamar } from "../tokoh";

export const S21: React.FC = () => {
  const { t, talk, line } = useShot(); const k = ramp(t, line(0).a + 1.3, line(0).a + 1.8);
  return (
    <Panggung amb="#101a2a" bloom={0.36} shake={0.5} from={[135, 246, 1.1]} to={[135, 228, 1.6]} sinar={[{ x: 135, y: 210, r: 210, c: RACUN, i: 0.95, fl: 0.06 }]}>
      <Par d={0.7}><Kamar /></Par><Par><Peniru x={135} y={590} s={1.95} eyes="wide" mata={k} talk={talk("Peniru")} mouth="smile" senyum={t > line(0).b + 0.05 ? 1 : 0} head={8 + k * 12} look={[0, 0]} /></Par>
    </Panggung>
  );
};
