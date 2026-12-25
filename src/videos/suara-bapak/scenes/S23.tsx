import React from "react";
import { Fog, Hills, Par, Sky, ramp, useShot } from "../../pasar-surup/kit";
import { Arga, PAGI, Panggung, Rim } from "../cahaya";

export const S23: React.FC = () => {
  const { t } = useShot();
  const A = <Arga x={135} y={552} s={2} selimut pack={undefined} eyes={t > 0.7 ? "open" : "closed"} noBlink={t < 0.8} look={[-1.5, ramp(t, 0.9, 1.4, 0, 3)]} brow="up" head={ramp(t, 0.8, 1.4, 6, -3)} la={[10, 4]} ra={[-ramp(t, 0.9, 1.6, 6, 26), ramp(t, 0.9, 1.6, 0, 158)]} />;
  return (
    <Panggung amb="#858ba6" bloom={0.26} from={[135, 224, 1]} to={[135, 262, 1.16]} sinar={[{ x: 250, y: 110, r: 330, c: PAGI, i: 1 }]} rim={<Par><Rim id="r23" c="#fff0cf" dx={-2.4} o={0.8}>{A}</Rim></Par>}>
      <Par d={0.1}><Sky m="day" /></Par><Hills m="fog" y={300} /><Fog y={330} o={0.6} /><Par>{A}</Par>
    </Panggung>
  );
};
