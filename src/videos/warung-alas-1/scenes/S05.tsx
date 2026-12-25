import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan, Karso, SENJA } from "../tokoh";

export const S05: React.FC = () => {
  const { t, talk } = useShot();
  const K = <Karso x={135} y={592} s={2.15} eyes={t > 2 ? "wide" : "half"} noBlink={t > 2} brow={t > 2 ? "mad" : "flat"} look={[0, 0.6]} mouth="flat" talk={talk("Mbah Karso")} head={-3 + ramp(t, 1.8, 2.4) * 6} ra={[-30, ramp(t, 0.2, 0.7, 0, -128)]} />;
  return (
    <Panggung amb="#33202a" bloom={0.32} from={[135, 252, 1]} to={[135, 232, 1.24]} sinar={[{ x: 10, y: 200, r: 260, c: SENJA, i: 0.95 }, { x: 250, y: 150, r: 180, c: BOHLAM, i: 0.55 }]} rim={<Par><Rim id="w5" c="#ffb27a" dx={2.4} o={0.6}>{K}</Rim></Par>}>
      <Hutan m="dusk" /><Par>{K}</Par>
    </Panggung>
  );
};
