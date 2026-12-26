import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { BULAN, Kebun, Tumpukan } from "../tokoh";

export const S28: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).a + 1.5; const k = ramp(t, h, h + 0.55, 0, 1, Easing.out(Easing.back(1.3))); const w = ramp(t, line(1).a - 0.2, line(1).a + 0.8);
  return (
    <Panggung amb="#171f3c" bloom={0.42} from={[135, 250, 1.06]} to={[135, 262, 1.3]} sinar={[{ x: 135, y: 250, r: 210, c: BULAN, i: 0.95 - w * 0.4 }, { x: 135, y: 270, r: 170, c: BOHLAM, i: w }, { x: 135, y: 440, r: 140, c: BULAN, i: 0.8 }]}>
      <Par d={0.8}><Kebun /></Par><Par><g transform={`translate(0 ${(1 - k) * 190})`} filter="url(#cut)"><path d="M112 480 L118 330 Q108 306 116 286 L112 250 Q117 242 123 249 L127 278 L128 238 Q134 231 140 238 L141 276 L147 244 Q153 238 158 246 L154 284 L164 268 Q172 266 172 275 L160 312 Q158 326 152 334 L160 480Z" fill="#a87850" /><path d="M120 300 q12 7 30 0 M118 350 q14 6 34 -2 M124 390 q10 5 24 0" stroke="#4a3020" strokeWidth="5" fill="none" opacity=".55" /></g><g filter="url(#cut)" transform={`translate(${-24 + k * 24} ${-60 + k * 60}) rotate(${-6 + k * 6})`}><path d="M-60 60 L70 226 Q74 256 92 268 L128 300 Q140 304 142 296 L128 280 L168 292 Q178 290 174 282 L140 264 L176 266 Q184 260 176 254 L138 246 L166 240 Q172 232 162 230 L124 226 Q112 206 100 200 L-10 30Z" fill="#b98253" /><path d="M-60 60 L30 176 L62 148 L-10 30Z" fill="#4c8f8a" /></g><Tumpukan x={135} y={456} s={1.5} bongkar={0.9} /></Par>
    </Panggung>
  );
};
