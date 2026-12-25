import React from "react";
import { random } from "remotion";
import { Fog, Ground, Hills, Lamp, Par, Sky, ramp, useShot } from "../../pasar-surup/kit";
import { API, BULAN, Panggung, Peniru, Pohon } from "../cahaya";

export const S09: React.FC = () => {
  const { t, q, line } = useShot(); const a = line(0).b - 0.75; const on = ramp(t, a, a + 0.12); const fk = on * (0.85 + 0.15 * random("k" + Math.floor(q * 12)));
  return (
    <Panggung amb="#121935" bloom={0.55} from={[135, 262, 1]} to={[137, 296, 1.42]} sinar={[{ x: 135, y: 60, r: 220, c: BULAN, i: 0.5 }, { x: 139, y: 300, r: 86, c: API, i: fk }, { x: 139, y: 336, r: 150, c: API, i: fk * 0.6, sy: 0.5 }]}
      depan={<><Fog y={330} o={0.24} c="#8093c4" n={8} /><Par d={1.7}><Pohon x={-2} w={56} c="#04050a" seed="v" /><Pohon x={272} w={60} c="#04050a" seed="w" /></Par></>}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" y={286} /><Par d={0.8}><Ground m="night" y={318} /><path d="M40 560 Q210 440 130 392 Q86 360 132 318 L146 318 Q116 360 168 390 Q262 440 214 560Z" fill="#59628a" filter="url(#sh)" /><Pohon x={60} w={20} c="#232c4c" seed="x" /><Pohon x={214} w={22} c="#232c4c" seed="y" /><Pohon x={100} w={10} c="#2d3860" seed="z" /><Pohon x={180} w={11} c="#2d3860" seed="za" /></Par>
      <Par><g opacity={on}><Peniru x={132} y={326} s={0.2} muka={false} top="#0c0b10" bottom="#0c0b10" skin="#0c0b10" hairC="#0c0b10" over={null} /><Lamp x={140} y={301} s={0.26} on={on} /></g></Par>
    </Panggung>
  );
};
