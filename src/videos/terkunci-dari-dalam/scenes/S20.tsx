import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Foto, Tangan } from "../tokoh";

export const S20: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 0.3, line(0).a + 1.7); const z = ramp(t, line(0).a + 2.6, line(0).a + 3.6);
  return (
    <Panggung amb="#352a1e" bloom={0.34} from={[135, 262, 1.02]} to={[142, 222, 1.36]} ease={() => z} sinar={[{ x: 135, y: 220, r: 220, c: LAMPU, i: 1 }]}>
      <Par><rect x={-250} y={-250} width={800} height={1000} fill="#8a5a34" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-250 ${-30 + i * 62} Q140 ${-40 + i * 62} 550 ${-26 + i * 62}`} stroke="#0003" strokeWidth="2.4" fill="none" />)}<g transform={`translate(${(1 - k) * 90} ${(1 - k) * 330})`}><Foto id="s20" x={118} y={214} s={1.4} r={4} sisi="kanan" /><g transform={`translate(${z * 46} ${z * 130})`}><Tangan x={166} y={344} s={1.4} r={-12} flip /></g></g></Par>
    </Panggung>
  );
};
