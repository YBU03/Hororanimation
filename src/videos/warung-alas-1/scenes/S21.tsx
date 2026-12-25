import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Gelas, Pojok } from "../tokoh";

export const S21: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a;
  return (
    <Panggung amb="#231d28" bloom={0.32} from={[135, 262, 1]} to={[150, 288, 1.28]} sinar={[{ x: 90, y: 180, r: 260, c: BOHLAM, i: 0.95, fl: 0.06 }, { x: 190, y: 390, r: 130, c: BOHLAM, i: 0.8 }]}>
      <Par d={0.7}><Pojok /></Par><Par><g filter="url(#sh)"><path d="M-60 300 H330 L380 470 H-110Z" fill="#8f6239" /><path d="M-110 470 H380 V600 H-110Z" fill="#5a3a24" /></g><path d="M-80 356 H350 M-96 412 H366" stroke="#0003" strokeWidth="2" /><Gelas x={92} y={362} s={2.1} isi={0} />
        <g filter="url(#cut)">{Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={184 + Math.cos(i * 2.4) * (8 + i * 1.9)} cy={392 + Math.sin(i * 2.4) * (3 + i * 0.75)} rx={3 + (i % 4)} ry={2 + (i % 3)} fill={i % 2 ? "#3a2416" : "#4e3220"} />)}</g><g filter="url(#sh)">{[[168, 388], [186, 396], [202, 386]].map(([x, y]) => <g key={x}><ellipse cx={x} cy={y} rx={13} ry={7} fill="#c9a86a" /><ellipse cx={x} cy={y - 1.5} rx={10} ry={5} fill="none" stroke="#8a6a34" strokeWidth="1.2" /></g>)}</g>
        <path filter="url(#cut)" d="M206 404 L240 392 L262 404 L250 409 L258 416 L236 408 L214 413Z" fill="#ddd6c2" opacity={ramp(t, b, b + 0.4)} />{t > b && [0, 1, 2].map((i) => { const k = ((t - b) * 0.5 + i / 3) % 1; return <path key={i} d={`M${172 + i * 14} ${376 - k * 46} q6 -8 0 -16 q-6 -8 0 -16`} stroke="#7a8a5a" strokeWidth="3" fill="none" opacity={(1 - k) * k * 1.8} filter="url(#blurS)" />; })}</Par>
    </Panggung>
  );
};
