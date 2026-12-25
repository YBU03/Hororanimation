import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Aturan, BOHLAM } from "../../warung-alas-1/tokoh";

export const S09: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a;
  return (
    <Panggung amb="#38281f" bloom={0.3} from={[135, 222, 1.02]} to={[131, 222, 1.24]} sinar={[{ x: 125, y: 230, r: 240, c: BOHLAM, i: 1, fl: 0.08 }]}>
      <Par><rect x={-200} y={-200} width={680} height={900} fill="#5a3a24" />{[20, 78, 136, 194, 252].map((x) => <path key={x} d={`M${x} -200 V700`} stroke="#0005" strokeWidth="3" />)}<Aturan x={135} y={190} s={1.05} r={-1.5 + osc(t, 3, 0.6)} sorot={6} k={ramp(t, a + 0.5, a + 1.7)} /></Par>
    </Panggung>
  );
};
