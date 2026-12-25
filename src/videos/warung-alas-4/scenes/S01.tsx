import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Karso, PUCAT, Pocong, Pojok } from "../../warung-alas-1/tokoh";
import { Genderuwo } from "../../warung-alas-3/tokoh";

export const S01: React.FC = () => {
  const { t, line } = useShot(); const o = 0.9 + osc(t, 0.21, 0.07); const k = ramp(t, line(0).a + 1.3, line(0).a + 2.6);
  return (
    <Panggung amb="#07070f" bloom={0.4} from={[135, 250, 1.02]} to={[132, 226, 1.42]} sinar={[{ x: 168, y: 330, r: 280, c: "#ff9a3c", i: o, fl: 0.12 }, { x: 135, y: 200, r: 200, c: PUCAT, i: 0.3 }]}>
      <Par d={0.7}><Pojok /></Par><Par d={0.85}><Genderuwo x={140} y={330} s={0.9} gelap={0.4} /><Pocong x={30} y={500} s={1.15} seed="z1" head={6} /><Pocong x={246} y={500} s={1.15} seed="z2" head={-6} /></Par><Par><Karso x={128} y={570} s={1.85} eyes="half" noBlink brow="flat" mouth="smile" look={[0, 0.5]} head={-k * 5} ra={[-40, -150]} />
        <g filter="url(#cut)"><path d="M190 380 L180 352" stroke="#e6d8b2" strokeWidth="3.4" /><path d="M172 480 L170 396 Q168 376 186 374 Q204 374 204 392 L212 480Z" fill="#54443a" /><path d="M170 400 Q166 372 186 370 Q206 372 204 398Z" fill="#98663f" /></g><g transform={`translate(179 350) scale(${1 + osc(t, 0.17, 0.12)})`}><path d="M0 4 Q-10 -6 0 -26 Q10 -6 0 4Z" fill="#ff9a2a" /><path d="M0 3 Q-5 -4 0 -14 Q5 -4 0 3Z" fill="#fff3c4" /></g></Par>
    </Panggung>
  );
};
