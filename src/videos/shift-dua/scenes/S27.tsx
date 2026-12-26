import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { AnakBaru, Mesin, NEON, Pabrik } from "../tokoh";

export const S27: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.2, 2.4, 0, 1, Easing.out(Easing.quad)); const { q } = useShot(); const w = walk(q, 1.1, 14 * (1 - ramp(t, 2, 2.4)));
  return (
    <Panggung amb="#3a4a4c" bloom={0.34} from={[135, 262, 1.02]} to={[135, 252, 1.18]} sinar={[{ x: 135, y: 130, r: 300, c: NEON, i: 0.95, fl: 0.04 }]}>
      <Par d={0.8}><Pabrik jam={7.1} jalan={0.7} /></Par><Par><AnakBaru x={-20 + k * 146} y={470} s={1.28} eyes="open" mouth="smile" look={[2 - k * 1.5, -0.5]} ll={w.ll} rl={w.rl} /><Mesin x={226} y={430} s={1.05} jalan={0} lampu={0} kain="#e6e2d6" /></Par>
    </Panggung>
  );
};
