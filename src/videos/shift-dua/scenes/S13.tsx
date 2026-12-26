import React from "react";
import { Fog, Par, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { DINGIN, Lorong, NEON, Sari, Wati } from "../tokoh";

export const S13: React.FC = () => {
  const { q, t, dur } = useShot(); const k = t / dur; const w = walk(q, 1.1, 18);
  return (
    <Panggung amb="#26343a" bloom={0.4} from={[135, 262, 1.03]} to={[135, 250, 1.2]} sinar={[{ x: 135, y: 130, r: 210, c: NEON, i: 0.9, fl: 0.22 }, { x: 135, y: 400, r: 170, c: DINGIN, i: 0.5 }]} depan={<Fog y={450} o={0.2} c="#a8c8d8" alas />}>
      <Par><Lorong pintu={ramp(t, 1.6, 2.8)} /></Par><Par><Sari back x={104 + k * 12} y={466 - k * 66} s={1.12 - k * 0.36} ll={w.ll} rl={w.rl} /><g transform={`translate(${172 - k * 14} ${464 - k * 66}) scale(${1.12 - k * 0.36})`}><Wati pucat back x={0} y={0} shadow={false} head={0} la={[1, 1]} ra={[-1, -1]} ll={[0, 0]} rl={[0, 0]} /></g></Par>
    </Panggung>
  );
};
