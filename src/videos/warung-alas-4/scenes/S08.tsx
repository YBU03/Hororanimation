import React from "react";
import { Easing } from "remotion";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { Uang } from "../../warung-alas-3/tokoh";

export const S08: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.15, 0.55, 0, 1, Easing.out(Easing.quad)); const p = osc(t, 0.5, 3);
  return (
    <Panggung amb="#201a24" bloom={0.34} shake={1.6} from={[135, 262, 1.04]} to={[135, 274, 1.2]} sinar={[{ x: 90, y: 190, r: 250, c: BOHLAM, i: 0.9, fl: 0.14 }, { x: 140, y: 380, r: 170, c: "#ffd98a", i: 0.8 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas handuk={false} x={135} y={580} s={1.9} eyes="wide" noBlink brow="sad" mouth="open" look={[0, 3.2]} head={osc(t, 0.4, 3)} la={[-34 + p, -60]} ra={[34 - p, 60]} /><path filter="url(#sh)" d="M-120 418 H400 V700 H-120Z" fill="#8f6239" /><Uang x={135} y={400 + k * 46 + p * 0.4} s={1.2} n={13} /><g filter="url(#cut)" transform={`translate(0 ${k * 46 + p * 0.4})`}><path d="M62 412 Q58 386 78 384 Q100 384 98 402 L96 420 Q74 428 62 412Z" fill="#ad7449" /><path d="M208 412 Q212 386 192 384 Q170 384 172 402 L174 420 Q196 428 208 412Z" fill="#ad7449" /></g></Par>
    </Panggung>
  );
};
