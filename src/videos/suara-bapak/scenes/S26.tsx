import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { API, Arga, Panggung, Rim } from "../cahaya";

export const S26: React.FC = () => {
  const { t, q, line } = useShot(); const b = line(0).a + 1.9; const turn = ramp(t, b, b + 0.7, 0, 42);
  const A = <Arga back x={70} y={618} s={2.05} selimut head={osc(q, 3, 1.5)} />;
  return (
    <Panggung amb="#0f0b16" bloom={0.42} from={[140, 256, 1.02]} to={[166, 262, 1.3]} sinar={[{ x: 150, y: 442, r: 170, c: API, i: 1, sy: 0.55, fl: 0.2 }, { x: 258, y: 262, r: 60, c: API, i: 0.7, fl: 0.3, sy: 1.9 }, { x: 170, y: 200, r: 220, c: "#5b4c8c", i: 0.5 }]} rim={<Par d={1.15}><Rim id="r26" c="#ffab5e" dx={-2.4} o={0.7} pudar={[400, 520]}>{A}</Rim></Par>}>
      <Par><rect x={-100} y={-100} width={470} height={760} fill="#8a6f50" /><g filter="url(#sh)"><rect x={66} y={20} width={196} height={424} fill="#4a301e" /><rect x={80} y={36} width={170} height={402} fill="#6b452a" /></g><path d="M96 58 H234 V204 H96Z M96 232 H234 V416 H96Z" fill="#0002" /><rect x={250} y={36} width={3.4} height={402} fill="#ffb04a" opacity=".85" /><rect x={80} y={437} width={170} height={5} fill="#ffc46a" /><rect x={-100} y={446} width={470} height={200} fill="#5a3a24" />
        <g transform="translate(228 246)" filter="url(#sh)"><rect x={-9} y={-20} width={18} height={44} rx={3} fill="#8a6a2c" /><g transform={`rotate(${turn})`}><rect x={-30} y={-4} width={34} height={8} rx={4} fill="#d9ab4a" /><circle r={7} fill="#c9993c" /></g></g></Par><Par d={1.15}>{A}</Par>
    </Panggung>
  );
};
