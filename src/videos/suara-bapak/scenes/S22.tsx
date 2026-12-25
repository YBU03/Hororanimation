import React from "react";
import { Fog, Hills, Lamp, Par, Sky, Stone, osc, useShot } from "../../pasar-surup/kit";
import { API, PAGI, Panggung } from "../cahaya";

export const S22: React.FC = () => {
  const { t, q } = useShot(); const f = Math.max(0, t - 0.7);
  return (
    <Panggung amb="#6d7794" bloom={0.26} from={[135, 200, 1.1]} to={[142, 300, 1.16]} sinar={[{ x: 200, y: 40, r: 330, c: PAGI, i: 0.9 }, { x: 196, y: 318, r: 60, c: API, i: 0.55, fl: 0.3 }]} depan={<Fog alas y={440} o={0.85} c="#dfe5ee" n={14} />}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" y={420} /><Fog y={400} o={0.8} n={10} />
      <Par><path d="M-80 172 L104 168 L122 184 L108 240 L124 320 L100 420 L116 640 H-80Z" fill="#615e58" filter="url(#cut)" /><path d="M-80 172 L104 168 L122 184 L60 198 L-80 200Z" fill="#6f8358" /><path d="M40 220 L54 330 L44 460 M84 210 L74 290 L90 380" stroke="#0005" strokeWidth="2.4" fill="none" />
        <g filter="url(#cut)"><path d="M58 60 L92 60 L94 146 L62 146Z" fill="#3b3f4c" /><path d="M60 142 H96 L98 160 Q126 162 128 176 H58Z" fill="#2a211c" /><path d="M58 174 H128 V181 H58Z" fill="#120d0b" /></g>
        {[0, 1, 2, 3].map((i) => <Stone key={i} seed={"j" + i} x={118 + i * 7 + f * (6 + i * 5)} y={186 + (i % 2) * 5 + Math.max(0, f - i * 0.12) ** 2 * 190} w={12 - i} h={9} r={f * 160 + i * 30} />)}
        <path d="M112 300 Q160 276 214 288 L212 293 Q160 284 114 310Z" fill="#2d211b" filter="url(#sh)" /><g transform={`rotate(${osc(q, 2, 10)} 196 289)`}><Lamp x={196} y={318} s={1.1} on={0.55} /></g></Par>
    </Panggung>
  );
};
