import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Aturan, BOHLAM } from "../../warung-alas-1/tokoh";

export const S13: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a;
  return (
    <Panggung amb="#38291f" bloom={0.3} from={[135, 222, 1.02]} to={[131, 208, 1.2]} sinar={[{ x: 135, y: 200, r: 240, c: BOHLAM, i: 1, fl: 0.08 }]}>
      <Par><rect x={-200} y={-200} width={680} height={900} fill="#5a3a24" />{[20, 78, 136, 194, 252].map((x) => <path key={x} d={`M${x} -200 V700`} stroke="#0005" strokeWidth="3" />)}<Aturan x={135} y={222} s={1.05} r={-1.5 + osc(t, 3, 0.6)} sorot={3} k={ramp(t, a + 0.4, a + 1.4)} /></Par>
    </Panggung>
  );
};
