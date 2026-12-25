import React from "react";
import { Fog, Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, Hutan, PUCAT, Pocong } from "../tokoh";

export const S17: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.5, 1.6);
  return (
    <Panggung amb="#0f1736" bloom={0.36} from={[135, 262, 1]} to={[135, 286, 1.3]} sinar={[{ x: 135, y: 180, r: 280, c: ALAS, i: 0.8 }, { x: 135, y: 350, r: 150, c: PUCAT, i: k * 0.8 }]} depan={<><Fog y={420} o={0.24} c="#8ea0d8" alas /><Par d={1.5}><path fillRule="evenodd" d="M-300 -300 H600 V800 H-300Z M36 60 V430 H234 V60Z" fill="#07060a" /></Par></>}>
      <Hutan jalan /><Par d={0.9}>{[[74, 0], [100, 1], [124, 2], [148, 3], [172, 4], [198, 5]].map(([x, i]) => <Pocong key={i} x={x} y={392 + (i % 2) * 8} s={0.36} seed={"r" + i} opacity={k} head={osc(t, 2.2, 5, i * 0.2)} />)}</Par>
    </Panggung>
  );
};
