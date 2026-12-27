import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Foto, Tetes } from "../tokoh";

export const S23: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 1.5, line(0).a + 2.1, 0, 1, Easing.in(Easing.cubic)); const d = ramp(t, line(0).b, line(0).b + 0.35, 0, 1, Easing.in(Easing.quad));
  return (
    <Panggung amb="#352a1e" bloom={0.36} from={[135, 250, 1.04]} to={[135, 226, 1.32]} sinar={[{ x: 135, y: 216, r: 210, c: LAMPU, i: 1 }]}>
      <Par><rect x={-250} y={-250} width={800} height={1000} fill="#8a5a34" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-250 ${-30 + i * 62} Q140 ${-40 + i * 62} 550 ${-26 + i * 62}`} stroke="#0003" strokeWidth="2.4" fill="none" />)}<Foto id="s23a" x={136 - (1 - k) * 34} y={222 + (1 - k) * 8} s={1.55} r={(1 - k) * -9} sisi="kiri" /><Foto id="s23b" x={136 + (1 - k) * 34} y={222 - (1 - k) * 8} s={1.55} r={(1 - k) * 9} sisi="kanan" />{d > 0 && d < 1 && <Tetes x={136} y={40 + d * 190} s={1.6} />}{d >= 1 && <ellipse cx={136} cy={242} rx={7} ry={4.5} fill="#e9f6fc" opacity=".7" />}</Par>
    </Panggung>
  );
};
