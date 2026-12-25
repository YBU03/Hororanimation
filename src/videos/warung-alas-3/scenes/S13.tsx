import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { Uang } from "../tokoh";

export const S13: React.FC = () => {
  const { t, dur } = useShot(); const k = ramp(t, 0, dur, 0, 1, (n) => n);
  return (
    <Panggung amb="#1c1826" bloom={0.36} from={[135, 262, 1.02]} to={[135, 286, 1.4]} ease={(n) => n} sinar={[{ x: 60, y: 170, r: 240, c: BOHLAM, i: 0.9 - k * 0.35, fl: 0.08 }, { x: 135, y: 400, r: 200, c: "#ffd98a", i: 0.5 + k * 0.5 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas handuk={false} x={135} y={590} s={1.95} eyes={t > 2 ? "wide" : "half"} noBlink brow="sad" mouth="flat" look={[0, 3.4]} head={osc(t, 3, 2)} /><path filter="url(#sh)" d="M-120 424 H400 V700 H-120Z" fill="#8f6239" /><Uang x={135} y={446} s={1.15} n={14} /></Par>
    </Panggung>
  );
};
