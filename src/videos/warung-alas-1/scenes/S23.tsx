import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Hutan, PUCAT, Warung } from "../tokoh";

export const S23: React.FC = () => {
  const { t, q, line } = useShot(); const k = ramp(t, line(0).b - 0.7, line(0).b + 0.3);
  return (
    <Panggung amb="#10183a" bloom={0.42} from={[135, 296, 1.16]} to={[135, 150, 1.42]} sinar={[{ x: 135, y: 236, r: 170, c: BOHLAM, i: 0.95, fl: 0.06 }, { x: 180, y: 60, r: 190, c: PUCAT, i: 0.35 + k * 0.5 }]} depan={<Par d={1.7}><Pohon x={-40} w={60} c="#04050a" seed="d6" /></Par>}>
      <Hutan /><Par d={0.6}><circle cx={196} cy={44} r={30} fill="#eaf0ff" /></Par><Par><g opacity={ramp(t, 0.9, 1.8)} filter="url(#cut)"><path d={`M150 92 Q146 44 160 28 Q184 18 194 34 Q206 56 ${214 + osc(q, 2.4, 3)} 96Z`} fill="#d9dbe6" /><path d={`M156 74 Q148 18 168 4 Q192 -4 198 20 Q206 54 ${196 + osc(q, 2.4, 3)} 84 Q188 60 184 40 Q172 52 170 84Z`} fill="#0b090c" /><path d={`M168 88 q-4 20 ${-6 + osc(q, 1.8, 3)} 34 l8 2 q4 -18 8 -34Z M188 88 q2 18 ${2 + osc(q, 1.8, 3, 0.4)} 32 l8 0 q0 -18 0 -32Z`} fill="#c3c6d4" /></g><Warung isi={<Bagas x={120} y={420} s={0.86} eyes="wide" noBlink brow="sad" look={[0, -2]} />} /></Par>
    </Panggung>
  );
};
