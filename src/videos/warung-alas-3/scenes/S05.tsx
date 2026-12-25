import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { BARA } from "../../warung-alas-2/tokoh";
import { Genderuwo } from "../tokoh";

export const S05: React.FC = () => {
  const { t, talk } = useShot(); const v = talk("Genderuwo");
  return (
    <Panggung amb="#241616" bloom={0.32} shake={v * 2.4} from={[135, 246, 1.02]} to={[140, 230, 1.2]} sinar={[{ x: 60, y: 130, r: 230, c: BOHLAM, i: 0.95, fl: 0.08 }, { x: 250, y: 260, r: 200, c: BARA, i: 0.7, fl: 0.2 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Genderuwo x={156} y={520} s={1.75} talk={v} look={[-3, 2]} r={osc(t, 3, 1.4)} /></Par><Par d={1.25}><Bagas handuk={false} back x={34} y={640} s={1.4} head={-6} /></Par>
    </Panggung>
  );
};
