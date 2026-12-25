import React from "react";
import { Ibu, Par, Room, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM } from "../../warung-alas-1/tokoh";

export const S08: React.FC = () => {
  const { q, line, t } = useShot(); const b = line(1).a;
  return (
    <Panggung amb="#4a3a44" bloom={0.3} from={[150, 280, 1.06]} to={[176, 296, 1.3]} sinar={[{ x: 70, y: 210, r: 220, c: BOHLAM, i: 0.95, fl: 0.06 }, { x: 260, y: 220, r: 150, c: ALAS, i: 0.5 }]}>
      <Par><Room /><g filter="url(#sh)"><rect x={58} y={352} width={230} height={56} fill="#5a351e" /><rect x={266} y={286} width={14} height={124} fill="#4a2c19" /><rect x={58} y={336} width={216} height={22} rx={8} fill="#d9d2bd" /></g><g transform="translate(228 322) rotate(-90)"><Ibu x={0} y={150} s={1} shadow={false} eyes="closed" brow="sad" mouth="flat" noBlink head={osc(q, 2, 1.2)} /></g><path filter="url(#cut)" d={`M60 ${318 + osc(q, 2.4, 1.6)} Q130 ${292 + osc(q, 2.4, 2)} 190 310 L194 362 H60Z`} fill="#7f5a8a" />
        <g opacity={ramp(t, b - 0.1, b + 0.2)} filter="url(#sh)"><path d="M26 262 L34 420 M54 262 L48 420" stroke="#8a6238" strokeWidth="6" /><path d="M20 260 H60" stroke="#a87848" strokeWidth="8" strokeLinecap="round" /><path d="M31 330 H51" stroke="#8a6238" strokeWidth="5" /></g></Par>
    </Panggung>
  );
};
