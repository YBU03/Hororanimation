import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { RACUN, Laras, Peniru, Seram, Teras } from "../tokoh";

export const S31: React.FC = () => {
  const { t, line } = useShot(); const h = line(1).a; const k = ramp(t, h + 0.2, h + 0.9); const r = ramp(t, 0.2, 1);
  return (
    <Panggung amb="#1a2038" bloom={0.42} shake={k > 0.5 ? 0.6 : 0} from={[190, 232, 1.4]} to={[213, 206, 2.3]} sinar={[{ x: 213, y: 206, r: 120, c: k > 0.4 ? RACUN : BOHLAM, i: 1 }]}>
      <Par><Teras buka={0} jendela={<g transform={`translate(0 ${(1 - r) * 60})`}><Laras x={193} y={322} s={0.66} eyes="wide" noBlink head={-8} mouth="smile" onHead={<Seram mata={k} senyum={k} kulit="#b98253" />} /><Peniru x={233} y={318} s={0.58} eyes="wide" mata={k} senyum={k} head={9} mouth="smile" /></g>} /></Par>
    </Panggung>
  );
};
