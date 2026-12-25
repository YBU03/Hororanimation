import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Bangku, Hutan, Warung } from "../../warung-alas-1/tokoh";
import { BARA, Asap } from "../tokoh";

export const S22: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.8, 2.8);
  return (
    <Panggung amb="#2a3050" bloom={0.4} from={[135, 270, 1.14]} to={[135, 256, 1.02]} sinar={[{ x: 135, y: 236, r: 170, c: BOHLAM, i: 0.8, fl: 0.06 }, { x: 246, y: 330, r: 150, c: BARA, i: 0.25 + k * 0.75, fl: 0.25 }, { x: 60, y: 40, r: 280, c: "#8ea4d8", i: 0.5 }]} depan={<><Asap x={226} y={420} o={0.2 + k * 0.5} /><Asap x={120} y={470} o={k * 0.4} /></>}>
      <Hutan jalan /><Par><Warung isi={<Bagas handuk={false} x={136} y={420} s={0.86} look={[4, 0]} brow="up" head={5} />} /><Bangku x={88} y={410} /></Par>
    </Panggung>
  );
};
