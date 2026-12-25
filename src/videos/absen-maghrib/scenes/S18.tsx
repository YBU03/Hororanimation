import React from "react";
import { Par, Sky, Tx, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { Dimas, KebunBambu, LAMPU, NILA } from "../tokoh";

export const S18: React.FC = () => {
  const { t, line } = useShot(); const u = line(1).a + 0.4;
  const D = <Dimas sampir x={135} y={640} s={2.45} eyes={t > u ? "half" : "wide"} noBlink brow="sad" look={[0, t > u ? 3 : 0]} mouth="sad" head={osc(t, 0.14, 1.1)} />;
  return (
    <Panggung amb="#10162e" bloom={0.3} from={[135, 250, 1]} to={[135, 236, 1.14]} sinar={[{ x: 256, y: 270, r: 230, c: LAMPU, i: 0.8, fl: 0.1 }, { x: 0, y: 200, r: 230, c: NILA, i: 0.75 }]} rim={<Par><Rim id="r18" c="#a9bcff" dx={2.4} o={0.6}>{D}</Rim></Par>}
      depan={<>{["Senin", "Selasa", "Rabu", "Kamis"].map((h, i) => { const a = u + i * 0.5; const v = ramp(t, a, a + 0.14); return <g key={h} opacity={v} transform={`translate(${[58, 212, 54, 216][i]} ${[108, 128, 296, 288][i]}) rotate(${[-8, 6, 7, -6][i]}) scale(${1.5 - v * 0.5})`}><path filter="url(#cut)" d="M-36 -20 L35 -22 L37 20 L-34 22Z" fill="#e9dcc0" /><Tx x={0} y={-3} s={14} w={800} c="#2a1a10">{h}</Tx><Tx x={0} y={14} s={13} w={900} c="#a8201c">BOLOS</Tx></g>; })}</>}>
      <Par d={0.1}><Sky m="night" /></Par><KebunBambu gelap /><Par>{D}</Par>
    </Panggung>
  );
};
