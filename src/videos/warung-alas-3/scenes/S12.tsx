import React from "react";
import { Ibu, Par, Room, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { Hp } from "../tokoh";

export const S12: React.FC = () => {
  const { t, line, q } = useShot(); const b = line(0).a + 1.75;
  if (t < b) return (
    <Panggung amb="#1e1c2e" bloom={0.36} from={[135, 244, 1.06]} to={[135, 236, 1.16]} sinar={[{ x: 40, y: 160, r: 230, c: BOHLAM, i: 0.8 }, { x: 206, y: 240, r: 170, c: "#cfe0ff", i: 0.85 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas handuk={false} x={122} y={586} s={1.95} eyes="wide" noBlink brow="sad" mouth="flat" look={[1, 0.5]} head={5} /><Hp x={196} y={262} s={1.15} r={10} belakang /><path filter="url(#cut)" d="M186 470 L176 290 Q172 262 190 256 Q212 250 214 268 Q220 292 212 312 L236 480Z" fill="#9c4438" /><path filter="url(#cut)" d="M178 300 Q170 266 184 258 L206 254 Q218 262 214 300Z" fill="#ad7449" /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#40333e" bloom={0.3} from={[150, 290, 1.02]} to={[128, 316, 1.16]} sinar={[{ x: 70, y: 210, r: 220, c: BOHLAM, i: 0.95, fl: 0.06 }, { x: 270, y: 240, r: 150, c: "#8ea4d8", i: 0.55 }]}>
      <Par><Room /><g filter="url(#sh)"><rect x={98} y={352} width={190} height={56} fill="#5a351e" /><rect x={98} y={336} width={176} height={22} rx={8} fill="#d9d2bd" /></g><g transform="translate(238 326) rotate(-90) scale(.86)"><Ibu x={0} y={150} s={1} shadow={false} eyes="closed" brow="sad" mouth="sad" noBlink head={osc(q, 1.2, 2.4)} /></g><path filter="url(#cut)" d={`M100 ${322 + osc(q, 1.4, 2)} Q160 ${300 + osc(q, 1.4, 3)} 206 316 L210 362 H100Z`} fill="#7f5a8a" />
        <g filter="url(#sh)"><rect x={34} y={352} width={52} height={56} fill="#6e4728" /><rect x={28} y={345} width={64} height={8} fill="#8f6239" /></g><g transform="translate(60 340) rotate(86) translate(0 -4)"><path d="M-8 -18 H8 V16 H-8Z" fill="#c98a5a" opacity=".45" stroke="#e8c9a0" strokeWidth="1" /><rect x={-5} y={-26} width={10} height={8} fill="#e6e0cd" /><rect x={-8} y={-8} width={16} height={12} fill="#e6e0cd" /></g></Par>
    </Panggung>
  );
};
