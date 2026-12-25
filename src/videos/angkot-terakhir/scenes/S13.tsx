import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Arwah, HPB, Kabin, MATI, Rani } from "../tokoh";

export const S13: React.FC = () => {
  const { t, talk } = useShot(); const k = ramp(t, 0.7, 1.1);
  return (
    <Panggung amb="#15202a" bloom={0.36} shake={1.4} from={[135, 250, 1.04]} to={[135, 238, 1.26]} sinar={[{ x: 180, y: 240, r: 190, c: HPB, i: 0.95 }, { x: 60, y: 200, r: 220, c: MATI, i: 0.6, fl: 0.12 }]}>
      <Par d={0.7}><Kabin laju={1.8} /></Par><Par d={0.85}><Arwah v={0} x={26} y={490} s={1.32} mata={k} head={10 - k * 6} look={[2.4, 0]} /><Arwah v={2} x={250} y={490} s={1.32} mata={k} head={-10 + k * 6} look={[-2.4, 0]} /></Par><Par><Rani x={132} y={592} s={1.95} eyes="wide" noBlink brow="sad" mouth="open" talk={talk("Rani")} look={[0, 0]} head={-4} /><path d={`M112 ${252 + ramp(t, 0.6, 2.2) * 34} q-4 8 0 11 q5 -3 0 -11Z`} fill="#d8ecf6" /><g transform="translate(202 268) rotate(12)"><rect x={-13} y={-34} width={26} height={66} rx={5} fill="#101015" filter="url(#sh)" /></g><path filter="url(#cut)" d="M190 480 L184 300 Q178 270 196 264 Q220 258 222 278 Q226 304 220 322 L244 490Z" fill="#c9772e" /><path filter="url(#cut)" d="M184 306 Q176 272 190 264 L214 260 Q226 268 222 306Z" fill="#b98253" /></Par>
    </Panggung>
  );
};
