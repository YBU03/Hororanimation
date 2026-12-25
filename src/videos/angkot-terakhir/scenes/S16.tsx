import React from "react";
import { Easing } from "remotion";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Kabin, MATI } from "../tokoh";

export const S16: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).a + 0.75; const k = ramp(t, h - 0.12, h, 0, 1, Easing.in(Easing.quad)); const j = t > h ? osc(t, 0.16, 2.4) * Math.max(0, 1 - (t - h)) : 0;
  return (
    <Panggung amb="#15222a" bloom={0.36} shake={t > h && t < h + 0.3 ? 9 : 0.5} from={[135, 250, 1.06]} to={[135, 250, 1.34]} sinar={[{ x: 40, y: 230, r: 220, c: "#ffe2a8", i: 0.75 }, { x: 210, y: 260, r: 190, c: MATI, i: 0.5 + k * 0.5 }]}>
      <Par d={0.6}><Kabin laju={0} bangku={false} /></Par><Par><g transform={`translate(${j} 0) rotate(-7 135 250)`}><g filter="url(#cut)"><path d="M300 208 L186 218 L182 282 L310 304Z" fill="#c9772e" /><path d="M192 224 L112 230 Q96 226 82 212 Q70 206 66 216 Q70 230 80 240 L44 242 Q32 246 38 256 L74 260 L36 266 Q28 274 38 280 L78 278 L46 288 Q42 298 54 300 L100 292 Q120 284 190 276Z" fill="#b98253" /></g></g>
        <g transform={`translate(${j + (1 - k) * 60} ${(1 - k) * 260})`} filter="url(#cut)"><path d="M120 320 L96 560 H196 L180 316Z" fill="#6d8478" /><path d="M118 326 Q108 290 118 268 L112 226 Q114 212 124 218 L132 262 L134 214 Q140 204 147 214 L148 260 L156 216 Q164 208 169 219 L166 264 L178 236 Q188 232 188 244 L180 290 Q184 312 180 326Z" fill="#a3b0aa" /><path d="M116 222 l6 -3 M137 212 h7 M159 214 l7 3" stroke="#5a6a72" strokeWidth="3.4" /><path d="M126 290 q20 8 44 0 M130 304 q16 6 38 0" stroke="#5a6a72" strokeWidth="1.6" fill="none" opacity=".7" /></g></Par>
    </Panggung>
  );
};
