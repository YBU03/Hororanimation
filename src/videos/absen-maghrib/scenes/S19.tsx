import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { Dimas, SOSOK, Sosok } from "../tokoh";

export const S19: React.FC = () => {
  const { t, dur } = useShot(); const k = ramp(t, 0.3, dur - 0.5); const m = t > 0.2 && t < dur - 0.9 ? Math.max(0, osc(t, 0.52, 0.55)) : 0;
  const D = <Dimas x={104} y={520} s={1.55} eyes="closed" brow="sad" mouth="flat" talk={m} head={5} la={[34, -148]} ra={[-34, 148]} />;
  return (
    <Panggung amb="#10172f" bloom={0.4} from={[140, 256, 1.02]} to={[122, 244, 1.18]} sinar={[{ x: 104, y: 330, r: 110 + k * 150, c: "#ffe2a4", i: 0.45 + k * 0.55 }, { x: 226, y: 210, r: 100, c: SOSOK, i: 0.9 * (1 - k * 0.5), fl: 0.3 }]} rim={<Par><Rim id="r19" c="#ffe9bd" dx={-2} o={k * 0.8}>{D}</Rim></Par>}>
      <Par><rect x={-100} y={-100} width={470} height={760} fill="#5d5a66" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-100 ${-20 + i * 48} H400`} stroke="#0003" strokeWidth="1.6" />)}<g filter="url(#sh)"><rect x={176} y={110} width={104} height={190} fill="#4a301e" /></g><svg x={184} y={118} width={90} height={174} viewBox="184 118 90 174"><rect x={184} y={118} width={90} height={174} fill="#8a7a50" /><g transform={`translate(${osc(t, 0.12, 1.5 + k * 3)} 0)`}><Sosok x={226} y={430} s={1.18} senyum={0.9 - k * 0.6} look={[-3, 1]} head={-6 + osc(t, 0.2, k * 7)} la={[150, 10]} ra={[-150, -10]} opacity={1 - ramp(t, dur - 0.7, dur - 0.1)} /></g></svg><path d="M229 118 V292" stroke="#4a301e" strokeWidth="4" />{D}</Par>
    </Panggung>
  );
};
