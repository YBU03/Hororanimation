import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { FotoGaji } from "../tokoh";

export const S01: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0, 0.35, 1, 0);
  return (
    <Panggung amb="#a08468" bloom={0.36} redup={k * 0.4} from={[135, 236, 1.04]} to={[142, 222, 1.24]} sinar={[{ x: 135, y: 210, r: 280, c: BOHLAM, i: 1 }]}>
      <Par d={0.6}><rect x={-250} y={-250} width={800} height={900} fill="#5e4630" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-220 + i * 34} -250 V650`} stroke="#0003" strokeWidth="2" />)}</Par><Par><FotoGaji id="a" teks={false} x={135} y={206} s={0.98} r={-3 + osc(t, 4, 0.6)} /></Par>
    </Panggung>
  );
};
