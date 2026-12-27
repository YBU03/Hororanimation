import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Yoga, Ratna, Dito, Ruang } from "../tokoh";

export const S24: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, 0.6, 1.2); const z = ramp(t, line(0).a, line(0).b + 0.6);
  return (
    <Panggung amb="#1f1914" bloom={0.36} from={[135, 256, 1.04]} to={[140, 240, 1.75]} ease={() => z} sinar={[{ x: 135, y: 180, r: 200, c: LAMPU, i: 0.95 }, { x: 142, y: 260, r: 60, c: "#eaf4ff", i: z * 0.5 }]}>
      <Par><Ruang lemari={0.1 + k * 0.14 + (t > 0.6 && t < 1.3 ? osc(t, 0.14, 0.02) : 0)} isi={<g opacity={ramp(t, 1.4, 2.6)}><Dito x={13.5} y={14} s={0.74} shadow={false} noBlink eyes="wide" look={[0, 0]} /></g>} ayun={osc(t, 3, 2)} /></Par><Par d={1.12}><g opacity={1 - ramp(t, line(0).a + 0.5, line(0).b)}><Ratna back x={32} y={560} s={1.5} head={6} /><Yoga back x={238} y={560} s={1.5} head={-6} /></g></Par>
    </Panggung>
  );
};
