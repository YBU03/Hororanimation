import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { TKP, Foto, Tangan } from "../tokoh";

export const S06: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 2.4, line(0).a + 3.2);
  return (
    <Panggung amb="#22323e" bloom={0.32} from={[135, 262, 1.02]} to={[122, 214, 1.36]} ease={() => k * 0.8 + t * 0.03} sinar={[{ x: 128, y: 220, r: 190, c: "#f4faff", i: 1 }, { x: 230, y: 400, r: 180, c: TKP, i: 0.5 }]}>
      <Par d={0.8}><rect x={-250} y={-250} width={800} height={1000} fill="#4a5c64" />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-250 ${-20 + i * 66} L550 ${40 + i * 66}`} stroke="#0003" strokeWidth="3" />)}</Par><Par><Foto id="s6" x={146} y={204} s={1.4} r={-5} sisi="kiri" /><Tangan x={128} y={318} s={1.35} r={-8} c="#a9774e" lengan="#6e4a5c" /></Par>
    </Panggung>
  );
};
