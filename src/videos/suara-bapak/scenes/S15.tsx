import React from "react";
import { Fog, Ground, Hills, Lamp, Par, Sky, osc, useShot } from "../../pasar-surup/kit";
import { API, Arga, Bapak, Panggung, Peniru, Pohon, Rim } from "../cahaya";

export const S15: React.FC = () => {
  const { q } = useShot();
  const B = <Bapak x={222} y={410} s={0.86} eyes="half" brow="sad" look={[-3, 0]} head={-4} shadow={false} />;
  return (
    <Panggung amb="#0c1026" bloom={0.42} from={[135, 262, 1.1]} to={[135, 262, 1]} sinar={[{ x: 32, y: 330, r: 160, c: API, i: 1, fl: 0.16 }, { x: 236, y: 270, r: 165, c: "#bcd2ff", i: 0.95 }]} rim={<Par><Rim id="r15" c="#ffab5e" dx={1.5} o={0.5}><Arga x={134} y={440} s={0.92} lampu={0} /></Rim><Rim id="r15b" c="#eaf1ff" dx={-1.5} o={0.55}>{B}</Rim></Par>} depan={<Fog alas y={446} o={0.42} c="#8595c2" n={9} />}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" y={296} /><Par d={0.6}><Pohon x={96} w={16} c="#4a3c3c" seed="ai" /><Pohon x={176} w={16} c="#38446e" seed="aj" /></Par><Par d={0.9}><Ground m="night" y={376} /></Par>
      <Par><Peniru x={48} y={410} s={0.86} senyum={0.45} ra={[-6, -4]} la={[34, -30]} /><Lamp x={20} y={350 + osc(q, 2.8, 2)} s={0.85} />{B}<Arga x={134} y={440} s={0.92} lampu={0} pack="#3f5a45" eyes="wide" noBlink brow="sad" look={[osc(q, 1.5, 4), 0]} head={osc(q, 1.5, 7)} /></Par>
    </Panggung>
  );
};
