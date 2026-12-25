import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Karso, Pocong, Pojok } from "../../warung-alas-1/tokoh";
import { Genderuwo } from "../tokoh";

export const S24: React.FC = () => {
  const { t, dur } = useShot(); const a = 0.35, c = dur - 0.3; const o = t < a ? 0 : t < a + 0.1 ? 1.3 : 0.9 + osc(t, 0.21, 0.08); const k = ramp(t, 0.7, 1.7);
  return (
    <Panggung amb="#05050a" bloom={0.42} redup={t > c ? 1 : 0} from={[135, 250, 1.02]} to={[135, 236, 1.26]} sinar={[{ x: 168, y: 330, r: 270, c: "#ff9a3c", i: o, fl: 0.12 }, { x: 168, y: 330, r: 60, c: "#ffe9b0", i: o }]}>
      <Par d={0.7}><Pojok /></Par><Par d={0.85}><Genderuwo x={140} y={330} s={0.9} gelap={0.4} /><Pocong x={30} y={500} s={1.15} seed="z1" head={6} /><Pocong x={246} y={500} s={1.15} seed="z2" head={-6} /></Par><Par><Karso x={128} y={570} s={1.85} eyes="wide" noBlink brow="flat" mouth="smile" look={[0, 0.5]} head={-k * 7} ra={[-40, -150]} />
        {k > 0 && <g transform={`rotate(${-k * 7} 128 311)`}><path filter="url(#cut)" d={`M${128 - 14 - k * 14} ${290 - k * 5} Q128 ${298 + k * 12} ${142 + k * 14} ${290 - k * 5} Q128 ${298 + k * 3} ${114 - k * 14} ${290 - k * 5}Z`} fill="#1a0806" stroke="#1a0806" strokeWidth="1.6" opacity={k} /></g>}
        <g filter="url(#cut)"><path d="M190 380 L180 352" stroke="#e6d8b2" strokeWidth="3.4" /><path d="M172 480 L170 396 Q168 376 186 374 Q204 374 204 392 L212 480Z" fill="#54443a" /><path d="M170 400 Q166 372 186 370 Q206 372 204 398Z" fill="#98663f" /></g>{t > a && <g transform={`translate(179 350) scale(${1 + osc(t, 0.17, 0.12)})`}><path d="M0 4 Q-10 -6 0 -26 Q10 -6 0 4Z" fill="#ff9a2a" /><path d="M0 3 Q-5 -4 0 -14 Q5 -4 0 3Z" fill="#fff3c4" /></g>}</Par>
    </Panggung>
  );
};
