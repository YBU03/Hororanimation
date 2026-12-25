import React from "react";
import { Fog, Hills, Par, Sky, ramp, useShot } from "../../pasar-surup/kit";
import { Arga, Bapak, Panggung, Pohon, Rim } from "../cahaya";

export const S20: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, 0.3, 1.7); const b = line(1).a;
  const B = <Bapak x={135} y={470} s={1.42} shadow={false} eyes="half" look={[0, 2.6]} head={5} brow="sad" mouth="smile" />;
  return (
    <Panggung amb="#121533" bloom={0.4} from={[135, 252, 1.02]} to={[135, 262, 1.18]} redup={ramp(t, 4.9, 5.55)} sinar={[{ x: 135, y: 150, r: 250, c: "#ffdca0", i: 0.35 + k * 0.6 }, { x: 135, y: 370, r: 160, c: "#ffc98a", i: k * 0.6 }]} rim={<Par><g opacity={k}><Rim id="r20" c="#fff0cf" dx={0} dy={2.4} o={0.6}>{B}</Rim></g></Par>}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" y={290} /><Fog y={330} o={0.5} c="#d8c7a0" /><Par d={0.6}><Pohon x={28} w={24} c="#4a4658" seed="ao" /><Pohon x={244} w={26} c="#4a4658" seed="ap" /></Par>
      <Par><g opacity={0.35 + k * 0.6}>{B}</g><Arga x={135} y={508} s={1.06} selimut={k > 0.35} eyes="closed" noBlink brow={t > b ? "flat" : "sad"} mouth={t > b + 0.8 ? "smile" : "flat"} head={k * 7} ll={[74, -128]} rl={[-74, 128]} la={[14, -40]} ra={[-14, 40]} />
        <g opacity={k}>{[-1, 1].map((s) => <g key={s} transform={`translate(${135 + s * 34} ${364 + (1 - k) * -40}) scale(${s} 1) rotate(26)`} filter="url(#cut)"><path d="M-9 -34 L9 -34 L8 0 Q10 16 0 20 Q-10 16 -9 0Z" fill="#a87146" /><path d="M-12 -70 H12 L10 -26 H-10Z" fill="#75683f" /></g>)}</g></Par>
    </Panggung>
  );
};
