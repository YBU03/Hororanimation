import React from "react";
import { Easing } from "remotion";
import { Fog, Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { Angkot, MATI, Rani } from "../tokoh";

export const S15: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a - 0.2, line(0).a + 0.55, 0, 1, Easing.in(Easing.quad));
  return (
    <Panggung amb="#121a34" bloom={0.5} shake={k > 0.98 && t < line(0).a + 0.8 ? 6 : 0} from={[135, 280, 1.04]} to={[130, 296, 1.34]} sinar={[{ x: 125, y: 300, r: 60 + k * 170, c: MATI, i: 0.4 + k * 0.6 }, { x: 20, y: 340, r: 130, c: "#ffe9b0", i: 0.7 }]} depan={<Fog y={440} o={0.3} c="#8ea0d8" alas />}>
      <Par d={0.5}><rect x={-250} y={-250} width={800} height={620} fill="#1c2b58" />{[-30, 40, 110, 190, 260].map((x, i) => <Pohon key={x} x={x} w={18} c="#101b3c" seed={"r5" + i} />)}</Par><rect x={-250} y={370} width={800} height={400} fill="#363d50" /><Par><path d={`M96 420 H${104 + k * 56} L${120 + k * 110} 520 H${70 - k * 20}Z`} fill="#a8d8c6" opacity={0.35 * k} /><Angkot x={140} y={420} s={1.16} laju={0} buka={k} isi={<g transform="translate(-6 -24)"><clipPath id="pt"><rect x={-28} y={-97} width={56} height={98} /></clipPath><g clipPath="url(#pt)"><Rani x={0} y={12} s={0.5} eyes="wide" noBlink brow="sad" look={[-1, 2]} /></g></g>} /></Par>
    </Panggung>
  );
};
