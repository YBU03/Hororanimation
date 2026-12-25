import React from "react";
import { Fog, Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Bayangan, Gelas, PUCAT, Pojok } from "../tokoh";

export const S11: React.FC = () => {
  const { t, q } = useShot(); const k = ramp(t, 1.2, 2.4);
  return (
    <Panggung amb="#171a30" bloom={0.36} from={[118, 262, 1.02]} to={[160, 266, 1.2]} sinar={[{ x: 40, y: 150, r: 230, c: BOHLAM, i: 0.95, fl: 0.08 }, { x: 222, y: 270, r: 120, c: PUCAT, i: 0.12 + k * 0.28 }]} depan={<Fog y={470} o={0.16} c="#7f8fc4" alas />}>
      <Par><Pojok /><g transform="translate(146 158)" filter="url(#sh)"><circle r={24} fill="#4a301e" /><circle r={19} fill="#efe5cb" /><path d="M0 0 V-15 M0 0 L1 -11" stroke="#2a1a10" strokeWidth="2.4" strokeLinecap="round" />{[0, 3, 6, 9].map((i) => <circle key={i} cx={Math.sin(i * 0.5236) * 15.5} cy={-Math.cos(i * 0.5236) * 15.5} r={1.3} fill="#2a1a10" />)}</g>
        <Bayangan x={220} y={430} s={0.95} mata={k * 0.8} /><g filter="url(#sh)"><rect x={160} y={352} width={130} height={10} fill="#8f6239" /><rect x={172} y={362} width={9} height={70} fill="#4a2c19" /></g>
        <Bagas x={62} y={446} s={1.08} eyes={t > 1.7 ? "open" : "half"} look={[t > 1.7 ? 4 : 0, t > 1.7 ? 0 : 2]} head={t > 1.7 ? 6 : -5} la={[24, -110]} ra={[-26 + osc(q, 0.5, 6), 100]} hold={<Gelas x={2} y={20} s={0.8} isi={0} />} /></Par>
    </Panggung>
  );
};
