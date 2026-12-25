import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan, SENJA } from "../../warung-alas-1/tokoh";
import { BagasTua } from "../tokoh";

export const S19: React.FC = () => {
  const { t, talk, line } = useShot(); const b = line(0).a + 2.1; const k = ramp(t, b, b + 0.5);
  return (
    <Panggung amb="#2e1f28" bloom={0.32} from={[135, 252, 1]} to={[135, 230, 1.28]} sinar={[{ x: 10, y: 200, r: 260, c: SENJA, i: 0.95 }, { x: 250, y: 150, r: 190, c: BOHLAM, i: 0.65 }]}>
      <Hutan m="dusk" /><Par><BagasTua x={135} y={592} s={2.15} eyes={k > 0.5 ? "wide" : "half"} noBlink brow={k > 0.5 ? "mad" : "flat"} look={[0, 0.6]} talk={talk("Bagas Tua")} head={-3 + k * 6} ra={[-30, ramp(t, 0.2, 0.7, 0, -128)]} /></Par>
    </Panggung>
  );
};
