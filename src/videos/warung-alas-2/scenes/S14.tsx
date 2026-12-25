import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bangku, Gelas, Hutan } from "../../warung-alas-1/tokoh";
import { AYU, Ayu } from "../tokoh";

export const S14: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.1; const m = ramp(t, 0, 0.5) * 40;
  if (t < b) return (
    <Panggung amb="#1a1830" bloom={0.34} from={[135, 246, 1.1]} to={[135, 240, 1.18]} sinar={[{ x: 60, y: 160, r: 230, c: BOHLAM, i: 0.8 }, { x: 200, y: 240, r: 200, c: AYU, i: 0.75 }]}>
      <Hutan /><Par><Ayu x={135} y={566} s={1.9} eyes="half" look={[0, 0]} head={3} /><g transform={`translate(0 ${40 - m})`}><path filter="url(#cut)" d="M206 460 L158 312 L138 326 L160 470Z" fill="#d6d2de" /><g transform="rotate(-8 140 310)"><Gelas x={138} y={318} s={1.7} isi={0.8} /></g><path filter="url(#cut)" d="M166 322 Q170 300 158 294 Q140 290 124 298 Q122 304 130 305 L128 311 Q126 318 134 318 L136 326 Q152 334 166 322Z" fill="#dcc4b2" /></g></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#24223c" bloom={0.38} from={[135, 236, 1.06]} to={[135, 262, 1.34]} sinar={[{ x: 60, y: 150, r: 230, c: BOHLAM, i: 0.8 }, { x: 140, y: 280, r: 190, c: AYU, i: 0.95 }]}>
      <Par><rect x={-100} y={-100} width={500} height={700} fill="#7a5c42" />{[236, 266, 304, 350, 410].map((y) => <path key={y} d={`M-100 ${y} H400`} stroke="#0004" strokeWidth="2" />)}<rect x={-100} y={-100} width={500} height={312} fill="#3f2c20" /><g transform="translate(135 150) scale(1.7) translate(-135 -150)"><Bangku x={135} y={150} w={120} /></g><path filter="url(#cut)" d={`M78 -60 H192 L${200 + osc(t, 2.6, 3)} 206 L180 198 L162 212 L140 200 L112 212 L92 200 L${70 + osc(t, 2.6, 3)} 208Z`} fill="#e4e1ea" /><path d="M120 -60 L112 204 M156 -60 L162 202" stroke="#0002" strokeWidth="3" />
        <path filter="url(#cut)" d={`M${135 - 34 - (t - b) * 16} 292 Q${112} ${276 - (t - b) * 2} 140 ${280 - (t - b) * 2} Q${176 + (t - b) * 14} 278 ${172 + (t - b) * 16} 293 Q${160} ${304 + (t - b) * 4} 130 ${303 + (t - b) * 4} Q${106 - (t - b) * 8} 306 ${101 - (t - b) * 16} 292Z`} fill="#1f0d05" /><ellipse cx={122} cy={286} rx={13} ry={2.2} fill="#fff" opacity=".35" />{[0, 1, 2].map((i) => { const k = ((t - b) * 1.5 + i / 3) % 1; return <path key={i} d={`M136 ${202 + k * k * 80} q-6 10 0 14 q6 -4 0 -14Z`} fill="#1f0d05" />; })}</Par>
    </Panggung>
  );
};
