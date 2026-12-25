import React from "react";
import { Par, Sky, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { Bambu, Dimas, LAMPU, NILA, SOSOK } from "../tokoh";

export const S14: React.FC = () => {
  const { t, q, talk } = useShot(); const p = Math.abs(osc(q, 0.5, 1)); const e = ramp(t, 0.8, 1.8);
  const D = <Dimas sampir x={114} y={566} s={1.95} eyes="wide" brow="sad" noBlink look={[3.6, -1]} mouth="sad" talk={talk("Dimas")} head={4} ra={[-70 - p * 16, -80 + p * 14]} />;
  return (
    <Panggung amb="#111831" bloom={0.34} from={[135, 256, 1.02]} to={[128, 240, 1.16]} sinar={[{ x: 250, y: 330, r: 200, c: LAMPU, i: 0.85, sx: 0.7 }, { x: 10, y: 130, r: 250, c: NILA, i: 0.8 }]} rim={<Par><Rim id="r14" dx={2.4} c="#a9bcff" o={0.6}>{D}</Rim></Par>}>
      <Par d={0.1}><Sky m="night" /></Par><Par d={0.35}>{[-20, 10, 38, 64].map((x, i) => <Bambu key={i} x={x} w={8} c="#35466e" seed={"d" + i} />)}<g opacity={e}>{[0, 1].map((i) => <circle key={i} cx={26 + i * 9} cy={206} r={1.9} fill={SOSOK} />)}</g></Par>
      <Par><g filter="url(#sh)"><rect x={206} y={-60} width={200} height={640} fill="#4a301e" /><rect x={218} y={-60} width={200} height={640} fill="#7a4f30" /></g><rect x={218} y={-60} width={3} height={640} fill="#ffc46a" />{D}</Par>
    </Panggung>
  );
};
