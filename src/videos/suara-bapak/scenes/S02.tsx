import React from "react";
import { Fog, Hills, Par, Sky, ramp, useShot } from "../../pasar-surup/kit";
import { Arga, Panggung, Pohon, Rim, SENJA } from "../cahaya";

export const S02: React.FC = () => {
  const { t } = useShot(); const h = ramp(t, 0.9, 1.6);
  const A = <Arga x={140} y={596} s={2.25} lampu={0} pack="#3f5a45" eyes={t > 0.9 ? "wide" : "half"} brow={t > 0.9 ? "up" : "flat"} look={[h * 4.4, 0]} head={-4 + h * 12} />;
  return (
    <Panggung amb="#241a2c" bloom={0.26} from={[130, 246, 1.02]} to={[146, 232, 1.18]} sinar={[{ x: 0, y: 190, r: 260, c: SENJA, i: 1 }, { x: 250, y: 260, r: 120, c: "#5a4a86", i: 0.6 }]} rim={<Par><Rim id="r2" c="#ffa35c" dx={3} dy={0.6}>{A}</Rim></Par>} depan={<Par d={1.7}><Pohon x={262} w={50} c="#08080c" seed="dp" /></Par>}>
      <Par d={0.1}><Sky m="dusk" /></Par><Hills m="dusk" y={290} /><Par d={0.6}><Pohon x={38} w={18} c="#4a2415" seed="a" /><Pohon x={214} w={24} c="#3a1b12" seed="b" lean={3} /></Par><Par>{A}</Par><Fog alas y={440} c="#c98a5c" o={0.4} />
    </Panggung>
  );
};
