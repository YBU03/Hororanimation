import React from "react";
import { Easing } from "remotion";
import { Fog, Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM, SENJA } from "../../warung-alas-1/tokoh";
import { AngkotDepan, Jalan, Rani } from "../tokoh";

export const S03: React.FC = () => {
  const { t, line } = useShot(); const a = line(1).a - 0.4; const k = ramp(t, a, a + 2.6, 0, 1, Easing.in(Easing.quad));
  return (
    <Panggung amb="#2a3764" bloom={0.5} from={[135, 262, 1.02]} to={[135, 276, 1.14]} sinar={[{ x: 135, y: 280, r: 70 + k * 190, c: "#ffe9b0", i: k > 0 ? 0.5 + k * 0.5 : 0 }, { x: 60, y: 60, r: 330, c: ALAS, i: 0.55 }, { x: 60, y: 420, r: 170, c: BOHLAM, i: 0.6 }, { x: 135, y: 290, r: 190, c: SENJA, i: 0.75 * (1 - ramp(t, 0.6, 2)) }]} depan={<><Fog y={420} o={0.2} c="#8ea0d8" alas />{k > 0 && [-44, 44].map((e) => <circle key={e} cx={135 + e * (0.08 + k * 0.72)} cy={296 + k * 44} r={3 + k * 14} fill="#fff3c4" opacity=".55" filter="url(#blurS)" />)}</>}>
      <Jalan /><Par>{t > a && <AngkotDepan x={135} y={300 + k * 72} s={0.08 + k * 0.78} sopir />}</Par><Par d={1.25}><Rani back x={56} y={560} s={1.32} head={5} /></Par>
    </Panggung>
  );
};
