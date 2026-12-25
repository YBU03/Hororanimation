import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Aturan, BOHLAM } from "../tokoh";

export const S07: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const k = ramp(t, b - 0.1, b + 0.7);
  return (
    <Panggung amb="#38291f" bloom={0.3} from={[135, 240, 1]} to={[135, 240, 1.04]} sinar={[{ x: 135, y: 210 + k * 30, r: 240, c: BOHLAM, i: 1, fl: 0.08 }]} depan={<Par d={1}><path d={`M${-120 - ramp(t, 0, 0.5) * 260} -200 h260 v900 h-260Z`} fill="#0a0708" /></Par>}>
      <g transform={`translate(135 240) scale(${1.06 + k * 0.95}) translate(${-135 + k * 26} ${-240 - k * 86})`}><rect x={-200} y={-200} width={680} height={900} fill="#5a3a24" />{[20, 78, 136, 194, 252].map((x) => <path key={x} d={`M${x} -200 V700`} stroke="#0005" strokeWidth="3" />)}<path d="M-10 60 H280 M-10 430 H280" stroke="#3f2616" strokeWidth="16" /><Aturan x={135} y={236} s={1.02} r={-1.5 + osc(t, 3, 0.6)} /></g>
    </Panggung>
  );
};
