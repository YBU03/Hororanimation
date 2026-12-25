import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Karso } from "../../warung-alas-1/tokoh";

export const S23: React.FC = () => {
  const { t, talk } = useShot(); const v = talk("Mbah Karso"); const M = [[34, 200], [80, 140], [214, 150], [246, 220]]; const k = ramp(t, 0.3, 3);
  return (
    <Panggung amb="#07070d" bloom={0.2} from={[135, 240, 1.02]} to={[135, 232, 1.2]} sinar={[{ x: 135, y: 232, r: 120, c: "#5a6aa0", i: 0.18 + k * 0.22 }]} depan={<Par>{M.map(([x, y], i) => [-1, 1].map((e) => <circle key={`${i}${e}`} cx={x + e * 6} cy={y} r={2} fill="#e6eeff" opacity={(t * 0.6 + i * 0.3) % 1 < 0.06 ? 0 : 0.9} />))}</Par>}>
      <rect x={-100} y={-100} width={500} height={700} fill="#3a3a44" /><Par><Karso x={135} y={560} s={1.9} noBlink talk={v} brow="flat" look={[0, 0]} /></Par>
    </Panggung>
  );
};
