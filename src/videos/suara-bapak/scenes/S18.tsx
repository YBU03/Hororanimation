import React from "react";
import { random } from "remotion";
import { Ground, Hills, Par, Path, Sky, Sun, Tag, osc, useShot } from "../../pasar-surup/kit";
import { Arga, Bapak, Panggung } from "../cahaya";

export const S18: React.FC = () => {
  const { t, q } = useShot();
  return (
    <Panggung amb="#b88c62" bloom={0.42} from={[135, 262, 1.1]} to={[132, 250, 1.24]} sinar={[{ x: 214, y: 120, r: 330, c: "#ffd08a", i: 1 }, { x: 120, y: 330, r: 200, c: "#ffb45c", i: 0.7 }]}>
      <Par d={0.1}><Sky m="day" /><Sun x={214} y={130} c="#fff2c4" r={24} /></Par><Hills m="day" y={300} /><Par d={0.85}><Ground m="day" y={362} /><Path /></Par>
      <Par><Bapak x={104} y={446} s={1.06} eyes="happy" mouth="smile" head={8} ra={[-38, 6]} /><Arga kecil x={178} y={452} s={0.62} eyes="happy" mouth="smile" head={-8 + osc(q, 1.4, 3)} /></Par>
      <Par>{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={random("d" + i) * 270 + osc(q, 4, 8, i * 0.2)} cy={(random("e" + i) * 400 - t * 14 + 480) % 480} r={0.8 + random("f" + i) * 1.6} fill="#fff3cf" opacity=".7" />)}</Par><Tag w={104} y={104} at={0.72} s={20}>Nang</Tag>
    </Panggung>
  );
};
