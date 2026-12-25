import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, PUCAT, Pojok } from "../../warung-alas-1/tokoh";
import { Meja, Tirai } from "../tokoh";

export const S05: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.1, 0.35);
  return (
    <Panggung amb="#13162c" bloom={0.3} shake={k < 1 ? 3 : 0.8} from={[135, 250, 1.04]} to={[135, 262, 1.16]} sinar={[{ x: 20, y: 280, r: 230, c: BOHLAM, i: 0.85, fl: 0.1 }, { x: 190, y: 20, r: 220, c: PUCAT, i: 0.5 }]} depan={<Par d={1.3}><Tirai x={214} y={250 + osc(t, 3, 6)} w={96} n={18} /></Par>}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas x={112} y={590 + k * 26} s={2} eyes={k > 0.5 ? "half" : "wide"} noBlink brow="sad" mouth="sad" look={[0, k * 4]} head={-4 + k * 12} lean={-k * 5} la={[30, -128]} ra={[-30, 128]} /><Meja y={420} /></Par>
    </Panggung>
  );
};
