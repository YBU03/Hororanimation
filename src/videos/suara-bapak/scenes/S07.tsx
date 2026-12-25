import React from "react";
import { Hills, Par, Sky, ramp, useShot } from "../../pasar-surup/kit";
import { Arga, BULAN, Panggung, Pohon, Rim } from "../cahaya";

export const S07: React.FC = () => {
  const { t } = useShot(); const f = [0.3, 0.42, 0.6, 0.7, 0.98]; const on = t > 1.02 ? 0 : f.filter((x) => t > x).length % 2 ? 0.12 : 1;
  const A = <Arga x={132} y={512} s={1.62} lampu={on} pack="#3f5a45" eyes={t > 1 ? "wide" : "open"} brow="up" look={[0, t > 1 ? 0 : -3.6]} ra={[-ramp(t, 0.35, 0.7, 6, 120), -ramp(t, 0.35, 0.7, 6, 52)]} mouth={t > 1 ? "open" : "flat"} />;
  return (
    <Panggung amb="#10142c" bloom={0.36} from={[135, 252, 1.05]} to={[134, 236, 1.16]} sinar={[{ x: 132, y: 196, r: 210, c: "#fff0c0", i: on }, { x: 260, y: 40, r: 230, c: BULAN, i: 0.3 }]} rim={<Par><Rim id="r7" dx={-1.8} o={0.75}>{A}</Rim></Par>}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" /><Par d={0.6}><Pohon x={34} w={26} c="#4a4038" seed="n" /><Pohon x={232} w={22} c="#4a4038" seed="o" /></Par><Par>{A}</Par>
    </Panggung>
  );
};
