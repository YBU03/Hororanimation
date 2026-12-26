import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { HPB, LayarHP } from "../../angkot-terakhir/tokoh";
import { NEON, Pabrik } from "../tokoh";

export const S15: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.15; const g = osc(t, 0.07, 1.4);
  return (
    <Panggung amb="#26323a" bloom={0.42} from={[135, 240, 1.03]} to={[135, 224, 1.2]} sinar={[{ x: 135, y: 200, r: 220, c: HPB, i: 0.95 }, { x: 40, y: 60, r: 150, c: NEON, i: 0.5 }]}>
      <Par d={0.6}><Pabrik jam={8} jalan={0.6} /></Par><Par><LayarHP x={135 + g} y={218} s={1.16} r={-3 + g * 0.5} nama={t > b ? "Kel. Wati" : "Telepon"} jam="20.00" bat={64} tangan="#8a8f86" kulit="#9c6843" /></Par>
    </Panggung>
  );
};
