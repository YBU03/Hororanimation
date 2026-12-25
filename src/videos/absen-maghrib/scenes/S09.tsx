import React from "react";
import { Par, Sky, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { Dimas, KebunBambu, Raka, SOSOK } from "../tokoh";

export const S09: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const h = ramp(t, 0.3, 0.8); const r = ramp(t, b, b + 1.3);
  const D = <Dimas sampir x={128} y={610} s={2.25} eyes="wide" noBlink brow="sad" look={[osc(t, 1.6, 3), 0.4]} mouth="flat" head={osc(t, 0.3, 0.6)} ra={[-h * 30, h * 142]} />;
  return (
    <Panggung amb="#0f1530" bloom={0.3} from={[135, 250, 1]} to={[130, 232, 1.2]} sinar={[{ x: 20, y: 210, r: 240, c: "#b4c8ff", i: 0.9 }, { x: 270, y: 330, r: 170, c: SOSOK, i: 0.35 + r * 0.3 }]} rim={<Par><Rim id="r9" c="#cfe0ff" dx={2.4} o={0.7}>{D}</Rim></Par>}>
      <Par d={0.1}><Sky m="night" /></Par><KebunBambu gelap /><Par d={0.9}><g opacity={1 - r * 0.8}><Raka x={226 + r * 40} y={470} s={1.1 - r * 0.25} eyes="wide" noBlink brow="up" mouth="open" look={[-4, 0]} /></g></Par><Par>{D}</Par>
    </Panggung>
  );
};
