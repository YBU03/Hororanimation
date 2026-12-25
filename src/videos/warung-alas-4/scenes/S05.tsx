import React from "react";
import { Ibu, Par, Room, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Pojok } from "../../warung-alas-1/tokoh";
import { Uang } from "../../warung-alas-3/tokoh";
import { KarsoMuda } from "../tokoh";

export const S05: React.FC = () => {
  const { t, line } = useShot(); const b = line(0).a + 1.55; const k = ramp(t, b + 0.2, b + 1.1);
  if (t < b) return (
    <Panggung amb="#6a5636" bloom={0.34} from={[140, 290, 1.02]} to={[132, 300, 1.12]} sinar={[{ x: 70, y: 210, r: 250, c: "#ffd08a", i: 0.95, fl: 0.08 }, { x: 260, y: 260, r: 180, c: "#ffd08a", i: 0.4 }]}>
      <Par><Room /><g filter="url(#sh)"><rect x={98} y={352} width={190} height={56} fill="#5a351e" /><rect x={98} y={336} width={176} height={22} rx={8} fill="#d9d2bd" /></g><g transform="translate(238 326) rotate(-90) scale(.86)"><Ibu scarf="#8a7a5a" top="#6f5a3f" x={0} y={150} s={1} shadow={false} eyes="closed" brow="sad" mouth="sad" noBlink head={osc(t, 2, 1.4)} /></g><path filter="url(#cut)" d={`M100 ${322 + osc(t, 2.4, 1.6)} Q160 ${300 + osc(t, 2.4, 2)} 206 316 L210 362 H100Z`} fill="#8a6f4a" /><KarsoMuda x={60} y={444} s={1.08} eyes="half" brow="sad" mouth="sad" look={[3.4, 1]} head={6} ra={[-40, -60]} /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#54432a" bloom={0.36} from={[135, 270, 1.06]} to={[135, 280, 1.24]} sinar={[{ x: 100, y: 180, r: 240, c: "#ffc56b", i: 0.95, fl: 0.1 }, { x: 140, y: 400, r: 170, c: "#ffd98a", i: 0.85 }]}>
      <Par d={0.6}><Pojok /></Par><Par><KarsoMuda x={135} y={590} s={1.95} eyes="half" noBlink brow="sad" mouth="flat" look={[k * 3, 3 - k * 2]} head={-4 + k * 8} /><path filter="url(#sh)" d="M-120 424 H400 V700 H-120Z" fill="#8f6239" /><Uang x={135 + k * 18} y={446 - k * 14} s={1.1} n={13} /><g transform={`translate(${250 - k * 48} ${520 - k * 74}) rotate(-48)`} filter="url(#cut)"><path d="M-22 30 L-28 300 H32 L24 30Z" fill="#54443a" /><path d="M-20 34 Q-28 2 -14 -14 L-10 -30 Q-4 -36 -1 -28 L2 -34 Q8 -38 11 -28 L13 -22 Q20 -22 20 -10 Q28 14 20 34Z" fill="#98663f" /></g></Par>
    </Panggung>
  );
};
