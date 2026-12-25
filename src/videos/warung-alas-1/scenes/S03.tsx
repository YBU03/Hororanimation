import React from "react";
import { Ibu, Par, Room, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, SENJA } from "../tokoh";

export const S03: React.FC = () => {
  const { t, q } = useShot();
  return (
    <Panggung amb="#4a3a44" bloom={0.3} from={[135, 262, 1.04]} to={[150, 272, 1.16]} sinar={[{ x: 60, y: 200, r: 220, c: BOHLAM, i: 0.9, fl: 0.06 }, { x: 260, y: 200, r: 170, c: SENJA, i: 0.6 }]}>
      <Par><Room /><g filter="url(#sh)"><rect x={98} y={352} width={190} height={56} fill="#5a351e" /><rect x={266} y={286} width={14} height={124} fill="#4a2c19" /><rect x={98} y={336} width={176} height={22} rx={8} fill="#d9d2bd" /></g><g transform="translate(238 326) rotate(-90) scale(.86)"><Ibu x={0} y={150} s={1} shadow={false} eyes="closed" brow="sad" mouth="sad" noBlink head={osc(q, 2, 1.4)} /></g><path filter="url(#cut)" d={`M100 ${322 + osc(q, 2.4, 1.6)} Q160 ${300 + osc(q, 2.4, 2)} 206 316 L210 362 H100Z`} fill="#7f5a8a" />
        <Bagas handuk={false} x={62} y={438} s={1.04} eyes={t > 1.2 ? "half" : "open"} brow="sad" mouth="sad" look={[t > 1.2 ? 0 : 3.4, t > 1.2 ? 3 : 1]} head={6} ra={[-34, -96]} hold={<g transform="rotate(20)"><path d="M-6 2 H8 V28 H-6Z" fill="#8c4a2a" opacity=".75" /><rect x={-4} y={-5} width={10} height={8} fill="#e6e0cd" /><rect x={-6} y={10} width={14} height={11} fill="#e6e0cd" /></g>} /></Par>
    </Panggung>
  );
};
