import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Foto, Tangan } from "../tokoh";

export const S28: React.FC = () => {
  const { t } = useShot(); const a = ramp(t, 0.5, 1.3), b = ramp(t, 1.75, 2.8, 0, 1, Easing.in(Easing.quad));
  return (
    <Panggung amb="#2a2018" bloom={0.34} from={[135, 246, 1.12]} to={[135, 240, 1.2]} redup={ramp(t, 3, 3.35)} sinar={[{ x: 135, y: 216, r: 200, c: LAMPU, i: 1, fl: 0.05 }]}>
      <Par><rect x={-250} y={-250} width={800} height={1000} fill="#8a5a34" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-250 ${-30 + i * 62} Q140 ${-40 + i * 62} 550 ${-26 + i * 62}`} stroke="#0003" strokeWidth="2.4" fill="none" />)}<rect x={74} y={120} width={126} height={164} fill="#0002" /><g transform={`translate(${b * 20} ${b * 420})`}><Foto id="s28a" x={136} y={202} s={1.25} sisi="kiri" /><Foto id="s28b" x={136} y={202} s={1.25} sisi="kanan" /></g><g transform={`translate(${(1 - a) * 30 + b * 20} ${(1 - a) * 260 + b * 420})`}><Tangan x={140} y={318} s={0.95} c="#c08a5a" lengan="#c9503c" /></g></Par>
    </Panggung>
  );
};
