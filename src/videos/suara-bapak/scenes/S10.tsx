import React from "react";
import { Fog, Ground, Hills, Lamp, Par, Sky, osc, ramp, useShot } from "../../pasar-surup/kit";
import { API, BULAN, Panggung, Peniru, Pohon, Rim } from "../cahaya";

export const S10: React.FC = () => {
  const { t, q, talk } = useShot(); const lx = 184 + osc(q, 2.8, 4), ly = 354;
  const P = <Peniru x={126} y={444} s={1.08} senyum={0.12} head={-3 + osc(q, 4, 1.5)} talk={talk("Peniru") * 0.6} ra={[-44, -14]} la={[5, 3]} />;
  return (
    <Panggung amb="#0d1229" bloom={0.42} from={[135, 262, 1]} to={[134, 238, 1.24]} sinar={[{ x: lx, y: ly, r: 175, c: API, i: 1, fl: 0.14 }, { x: 60, y: 60, r: 200, c: BULAN, i: 0.34 }]} rim={<Par><Rim id="r10" dx={1.6} o={0.5}>{P}</Rim></Par>}
      depan={<><Fog alas y={448} o={0.4} c="#7f8fbc" n={9} /><Par d={1.6}><Pohon x={-6} w={44} c="#04050a" seed="aa" /></Par></>}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" y={290} /><Fog y={320} o={0.5} c="#7f93c8" /><Par d={0.7}><Pohon x={42} w={18} c="#2d3658" seed="ab" /><Pohon x={236} w={22} c="#5a4a42" seed="ac" /></Par><Par d={0.9}><Ground m="night" y={384} /></Par><Par>{P}<Lamp x={lx} y={ly} s={1} /></Par>
      <Par><ellipse cx={126} cy={250} rx={54} ry={48} fill="#05060d" opacity={0.62 - ramp(t, 1, 3.4) * 0.22} filter="url(#blur)" /></Par>
    </Panggung>
  );
};
