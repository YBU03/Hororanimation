import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LALU, Selot, Tangan } from "../tokoh";

export const S22: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 0.5, line(0).a + 0.95);
  return (
    <Panggung amb="#22323e" bloom={0.36} from={[135, 256, 1.04]} to={[135, 232, 1.2]} sinar={[{ x: 135, y: 220, r: 210, c: "#e4f2ff", i: 1 }, { x: 240, y: 400, r: 180, c: LALU, i: 0.4 }]}>
      <Par><rect x={-250} y={-250} width={800} height={1000} fill="#8d9a9c" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M-250 ${-120 + i * 34} H196`} stroke="#0004" strokeWidth="4" />)}<rect x={196} y={-250} width={360} height={1000} fill="#4a5a60" /><path d="M196 -250 V750" stroke="#1a2226" strokeWidth="6" /><Selot x={150} y={210} s={2.05} kunci={k} /><g transform={`translate(${k * 45 + ramp(t, 2.4, 3.6) * -60} ${ramp(t, 2.4, 3.6) * 90})`}><Tangan x={62} y={282} s={1.35} r={22} /></g></Par>
    </Panggung>
  );
};
