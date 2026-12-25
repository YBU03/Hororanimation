import React from "react";
import { Fog, Lamp, Par, Sky, osc, useShot } from "../../pasar-surup/kit";
import type { Cam } from "../../pasar-surup/kit";
import { API, Panggung, Peniru, Pohon, Rim } from "../cahaya";

export const S11: React.FC = () => {
  const { t, q, line } = useShot(); const n = t < line(1).a - 0.08 ? 0 : t < line(2).a - 0.08 ? 1 : 2;
  const c = ([[[132, 236, 1], [132, 232, 1.06]], [[128, 246, 1], [136, 240, 1.08]], [[135, 250, 1.12], [135, 250, 1.02]]] as [Cam, Cam][])[n];
  const P = n === 0 ? <Peniru x={132} y={650} s={2.7} senyum={0.1} head={-4} /> : n === 1 ? <Peniru x={136} y={640} s={3.7} senyum={0} head={0} la={[4, 2]} ra={[-4, -2]} /> : <Peniru x={135} y={436} s={1.02} muka={false} top="#0b0a10" bottom="#0b0a10" skin="#0b0a10" hairC="#0b0a10" over={null} head={5} lean={-3} la={[16, -34]} ra={[-26, -8]} />;
  return (
    <Panggung amb={n === 2 ? "#1a1c33" : "#0c1024"} bloom={n === 2 ? 0.6 : 0.3} from={c[0]} to={c[1]} sinar={n === 2 ? [{ x: 135, y: 320, r: 230, c: API, i: 1, fl: 0.12 }] : [{ x: 262, y: 470, r: 340, c: API, i: 1, fl: 0.14 }]} rim={n < 2 ? <Par><Rim id="r11" dx={2.6} o={0.55}>{P}</Rim></Par> : undefined} depan={n === 2 ? <Fog alas y={446} o={0.35} c="#caa27a" n={8} /> : undefined}>
      <Par d={0.1}><Sky m={n === 2 ? "dusk" : "night"} /></Par>{n === 2 && <Fog y={330} o={0.7} c="#ffd9a0" n={9} />}<Par d={0.6}><Pohon x={30} w={22} c="#3a3040" seed="ad" /><Pohon x={240} w={26} c="#3a3040" seed="ae" /></Par><Par>{P}{n === 0 && <path d="M40 110 H132 V320 H40Z" fill="#03040a" opacity=".82" filter="url(#blur)" />}{n === 2 && <Lamp x={193 + osc(q, 2.8, 3)} y={352} s={0.95} />}</Par>
    </Panggung>
  );
};
