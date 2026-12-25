import React from "react";
import { Fog, Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bayangan, PUCAT, Pocong, Pojok } from "../../warung-alas-1/tokoh";
import { Ayu, Kunti, Tirai } from "../../warung-alas-2/tokoh";
import { Genderuwo } from "../tokoh";

export const S19: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).a + 0.85; const o = t > h - 0.1 && t < h; const n = t >= h; const u = ramp(t, h, h + 1.8);
  return (
    <Panggung amb={o ? "#040408" : "#161a36"} bloom={0.36} shake={n && t < h + 0.35 ? 8 : n ? 1.2 : 0} from={[135, 262, 1.02]} to={[135, 250, 1.24]} sinar={[{ x: 135, y: 250, r: 290, c: PUCAT, i: o ? 0 : n ? 0.95 : 0.4 }, { x: 30, y: 60, r: 180, c: BOHLAM, i: o ? 0 : 0.4 }]} depan={<Fog y={480} o={0.2} c="#8ea0d8" alas />}>
      <Par d={0.8}><Pojok /></Par>{!n ? <Par><Ayu back x={78} y={468} s={1.05} /><g filter="url(#blurS)"><Bayangan x={24} y={470} s={1} c="#b9b4a4" /></g><Bayangan x={190} y={466} s={1.05} c="#c4bfae" /><Tirai x={138} y={120} w={56} /><Bayangan x={250} y={470} s={1} c="#b9b4a4" /></Par>
        : <Par><Genderuwo x={135} y={432} s={1.22} look={[0, 1]} gelap={0.25} /><Pocong x={24} y={500} s={1.05} seed="n1" head={8} /><Pocong x={250} y={500} s={1.05} seed="n2" head={-8} /><Ayu x={84} y={536} s={1.18} eyes="wide" senyum={1} head={9} /><Pocong x={190} y={540} s={1.18} seed="n3" head={-6} talk={u * 0.8} /><Kunti x={135} y={104 + u * 8} s={0.85} tangan /></Par>}
    </Panggung>
  );
};
