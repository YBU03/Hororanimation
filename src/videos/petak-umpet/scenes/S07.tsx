import React from "react";
import { Par, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, SENJA } from "../../warung-alas-1/tokoh";
import { Kebun } from "../tokoh";

export const S07: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0, 0.9);
  return (
    <Panggung amb="#7a5240" bloom={0.46} redup={1 - k} from={[135, 250, 1.12]} to={[135, 262, 1.02]} sinar={[{ x: 210, y: 210, r: 320, c: SENJA, i: 1 }, { x: 60, y: 380, r: 200, c: BOHLAM, i: 0.7 }]}>
      <Par><Kebun senja={1} /></Par><Par d={1.3}><Kebun senja={1} depan /></Par>{t > 0.4 && <g opacity={ramp(t, 0.5, 0.9)} transform="translate(135 200) rotate(-2)"><path filter="url(#cut)" d="M-96 -20 L95 -23 L98 20 L-94 22Z" fill="#efe5cb" /><Tx x={0} y={7} s={19} w={900} c="#5a2418">TIGA HARI LALU</Tx></g>}
    </Panggung>
  );
};
