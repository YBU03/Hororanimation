import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { TKP, Harun, Kursi, Cucian } from "../tokoh";

export const S05: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a; const x = 60 + ramp(t, a + 0.2, a + 1.4) * 60 + ramp(t, a + 2.5, a + 3.7) * 112; const y = 400 - ramp(t, a + 0.2, a + 1.4) * 110 - ramp(t, a + 2.5, a + 3.7) * 26;
  return (
    <Panggung amb="#182631" bloom={0.4} from={[130, 262, 1.03]} to={[146, 262, 1.14]} sinar={[{ x, y, r: 118, c: "#f4faff", i: 1 }, { x: 135, y: 200, r: 300, c: TKP, i: 0.34 }]}>
      <Par><Cucian /><Kursi id="s5" x={128} y={440} s={0.96}><Harun x={0} y={0} shadow={false} noBlink eyes="closed" lean={3} head={22} la={[10, 4]} ra={[-10, -4]} hold={<path d="M-9 4 L8 2 L10 22 L2 19 L-7 24Z" fill="#f2ead2" />} /></Kursi></Par>
    </Panggung>
  );
};
