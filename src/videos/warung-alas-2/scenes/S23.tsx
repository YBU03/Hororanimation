import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Aturan, BOHLAM } from "../../warung-alas-1/tokoh";
import { BARA, Asap } from "../tokoh";

export const S23: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a;
  return (
    <Panggung amb="#38241c" bloom={0.32} from={[135, 218, 1.02]} to={[131, 214, 1.2]} sinar={[{ x: 120, y: 230, r: 240, c: BOHLAM, i: 0.95, fl: 0.12 }, { x: 260, y: 400, r: 190, c: BARA, i: 0.7, fl: 0.2 }]} depan={<Asap x={200} y={500} o={0.35} />}>
      <Par><rect x={-200} y={-200} width={680} height={900} fill="#5a3a24" />{[20, 78, 136, 194, 252].map((x) => <path key={x} d={`M${x} -200 V700`} stroke="#0005" strokeWidth="3" />)}<Aturan x={135} y={222} s={1.05} r={-1.5 + osc(t, 1.4, 1)} sorot={5} k={ramp(t, a + 0.4, a + 1.4)} /></Par>
    </Panggung>
  );
};
