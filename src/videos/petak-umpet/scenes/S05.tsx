import React from "react";
import { ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, RACUN, Peniru, Kamar } from "../tokoh";

export const S05: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 1.35, line(0).a + 2.1); const y = 200 + k * 236;
  return (
    <Panggung amb="#121c30" bloom={0.36} shake={0.4} from={[135, 262, 1]} to={[135, 262, 1.06]} sinar={[{ x: 135, y: 200 - k * 20, r: 200, c: RACUN, i: 0.95 - k * 0.4 }, { x: 135, y: 290, r: 190, c: BULAN, i: k }]}>
      <g transform={`translate(${135} ${240}) scale(${1.5 + k * 1.1}) translate(${-135 - k * 0} ${-y + k * 30})`}><Kamar /><Peniru diri id="a5" x={135} y={424} s={1.12} senyum={1} eyes="wide" head={7} look={[0, 0]} /></g>
    </Panggung>
  );
};
