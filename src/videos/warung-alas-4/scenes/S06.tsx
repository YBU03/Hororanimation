import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Karso, Pojok } from "../../warung-alas-1/tokoh";
import { Sobekan } from "../tokoh";

export const S06: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.35, 1.3);
  return (
    <Panggung amb="#19151d" bloom={0.32} from={[135, 270, 1.04]} to={[135, 262, 1.2]} sinar={[{ x: 135, y: 270, r: 250, c: "#ffac52", i: 0.95, fl: 0.1 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Karso x={135} y={660} s={2.5} eyes="half" noBlink look={[0, 3]} mouth="flat" head={3} /><g transform={`translate(${196 - k * 52} ${430 - k * 120}) rotate(${16 - k * 20})`}><g transform="scale(.8) translate(0 -118)"><Sobekan /></g><g filter="url(#cut)"><path d="M10 24 L26 300 H84 L66 20Z" fill="#54443a" /><path d="M12 34 Q2 8 16 -6 L40 -16 Q60 -14 64 4 L68 30Z" fill="#98663f" /><path d="M14 2 Q2 -6 -2 -18 Q4 -26 12 -18 L28 -4Z" fill="#a8744a" /></g></g></Par>
    </Panggung>
  );
};
