import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { Uang } from "../tokoh";

export const S08: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.3, 1.4);
  return (
    <Panggung amb="#261e26" bloom={0.34} from={[135, 250, 1.04]} to={[135, 240, 1.18]} sinar={[{ x: 70, y: 160, r: 260, c: BOHLAM, i: 0.95, fl: 0.05 }, { x: 160, y: 380, r: 170, c: "#ffd98a", i: 0.7 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas handuk={false} x={116} y={590} s={1.95} eyes="wide" noBlink brow="up" mouth={k > 0.5 ? "open" : "flat"} look={[1.5, 3.4]} head={-4 + k * 7} /><path filter="url(#sh)" d="M-120 408 H400 V700 H-120Z" fill="#8f6239" /></Par><Par d={1.12}><Uang x={176} y={436} s={1.2} n={16} /></Par>
    </Panggung>
  );
};
