import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { Siluet } from "../tokoh";

export const S02: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.5, 1.1);
  return (
    <Panggung amb="#17131c" bloom={0.32} from={[135, 246, 1.1]} to={[135, 240, 1.26]} sinar={[{ x: 60, y: 210, r: 250, c: "#ffac52", i: 0.95, fl: 0.1 }, { x: 250, y: 330, r: 150, c: ALAS, i: 0.4 }]}>
      <Par d={0.6}><Pojok /></Par><Par d={0.8}><Siluet dx={46} dy={-20} s={1.06} o={0.5}><Bagas handuk={false} x={135} y={590} s={1.95} head={4} shadow={false} /></Siluet></Par><Par><Bagas handuk={false} x={122} y={590} s={1.95} eyes="wide" noBlink brow="sad" mouth={k > 0.5 ? "open" : "flat"} look={[-1 - k * 2, 1 + k * 2.8]} head={2 - k * 7} /></Par>
    </Panggung>
  );
};
