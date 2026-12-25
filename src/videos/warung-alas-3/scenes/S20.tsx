import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Bayangan, PUCAT, Pojok } from "../../warung-alas-1/tokoh";
import { Uang } from "../tokoh";

export const S20: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 0.8, line(0).b);
  return (
    <Panggung amb="#171528" bloom={0.32} from={[135, 262, 1.02]} to={[135, 244, 1.24]} sinar={[{ x: 130, y: 250, r: 210, c: BOHLAM, i: 0.95, fl: 0.14 }, { x: 0, y: 200, r: 150, c: PUCAT, i: 0.4 }, { x: 270, y: 200, r: 150, c: PUCAT, i: 0.4 }]}>
      <Par d={0.6}><Pojok /></Par><Par d={0.85}><Bayangan x={20} y={470} s={1.3} mata={1} /><Bayangan x={252} y={470} s={1.3} mata={1} /></Par><Par><Bagas handuk={false} x={135} y={576} s={1.75} eyes={k > 0.5 ? "half" : "wide"} noBlink brow="sad" mouth="sad" look={[0, k * 3.6]} head={k * 5} la={[-52, -118]} ra={[52, 118]} /><Uang x={135} y={420 + k * 4} s={1.1} n={12} /><g filter="url(#cut)"><path d="M70 424 Q66 404 82 402 Q100 402 100 416 L98 432 Q80 440 70 424Z" fill="#ad7449" /><path d="M200 424 Q204 404 188 402 Q170 402 170 416 L172 432 Q190 440 200 424Z" fill="#ad7449" /></g></Par>
    </Panggung>
  );
};
