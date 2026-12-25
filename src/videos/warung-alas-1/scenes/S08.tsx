import React from "react";
import { Par, Tx, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan, Lampu } from "../tokoh";

export const S08: React.FC = () => {
  const { t, q, line } = useShot(); const a = line(0).a; const ay = osc(q, 2.2, 6); const g = t > 2.9 && Math.floor(t * 14) % 3 === 0 ? 0.3 : 1;
  return (
    <Panggung amb="#121a38" bloom={0.5} from={[135, 246, 1.02]} to={[135, 226, 1.2]} sinar={[{ x: 135 + ay * 2, y: 236, r: 230, c: BOHLAM, i: g, fl: 0.05 }, { x: 135 + ay * 2, y: 236, r: 70, c: "#fff3cf", i: g }]} depan={<g transform={`translate(135 ${ramp(t, a, a + 0.25, 560, 432)}) rotate(-2)`}><path filter="url(#cut)" d="M-104 -20 L103 -23 L106 20 L-102 22Z" fill="#e6d8b2" /><Tx x={0} y={6} s={13} w={900} c="#7a2a20">1. Lampu jangan pernah mati</Tx></g>}>
      <Hutan /><Par><path filter="url(#cut)" d="M-120 96 L-20 -60 H290 L390 96 Q135 78 -120 96Z" fill="#6a5535" /><Lampu x={135} y={236} s={3} on={g} tali={60} r={ay * 0.7} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${135 + Math.cos(t * (3 + i) + i * 2) * (52 + i * 12)} ${236 + Math.sin(t * (4 + i) + i) * 40})`}><path d="M0 0 l-6 -4 l1 6Z M0 0 l6 -4 l-1 6Z" fill="#cfc4a0" /></g>)}</Par>
    </Panggung>
  );
};
