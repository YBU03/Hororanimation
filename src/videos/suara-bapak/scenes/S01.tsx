import React from "react";
import { Par, Room, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Bapak, Panggung } from "../cahaya";

export const S01: React.FC = () => {
  const { t, q, dur } = useShot(); const bend = osc(q, 1.7, 2) + ramp(t, dur - 1, dur - 0.5, 0, 9);
  return (
    <Panggung amb="#120d12" bloom={0.32} from={[135, 236, 1.02]} to={[135, 206, 1.38]} sinar={[{ x: 52, y: 262, r: 210, i: 1, fl: 0.22 }, { x: 135, y: 190, r: 120, c: "#ffb868", i: 0.5, fl: 0.15 }]}>
      <Par><Room /><g filter="url(#cut)"><rect x={70} y={98} width={130} height={172} rx={2} fill="#4a2c19" /><rect x={79} y={107} width={112} height={154} fill="#cdbf9b" /></g>
        <svg x={83} y={111} width={104} height={146} viewBox="83 111 104 146"><rect x={83} y={111} width={104} height={146} fill="#8d9a86" /><Bapak x={135} y={398} s={1.18} shadow={false} noBlink mouth="smile" eyes="open" head={0} /></svg>
        <path filter="url(#sh)" d="M70 128 L104 96 L116 96 L70 142Z M200 128 L166 96 L154 96 L200 142Z" fill="#101014" />
        <g filter="url(#cut)"><rect x={8} y={300} width={256} height={10} fill="#5d3a22" /><rect x={8} y={310} width={256} height={18} fill="#432817" /></g>
        <g filter="url(#sh)"><path d="M38 300 L42 276 H62 L66 300Z" fill="#7d5a2c" /><rect x={49} y={266} width={6} height={12} fill="#e8dcc0" /></g><path d={`M52 268 Q44 256 ${52 + bend} 244 Q60 256 52 268Z`} fill="#ffc04a" /><path d={`M52 266 Q48 259 ${52 + bend * 0.6} 252 Q56 259 52 266Z`} fill="#fff3c4" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={176 + i * 9} cy={296 - (i % 2) * 4} r={5} fill="#f1ead6" filter="url(#sh)" />)}</Par>
    </Panggung>
  );
};
