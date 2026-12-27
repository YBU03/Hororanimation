import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { TKP, Ratna, Cucian, Foto } from "../tokoh";

export const S07: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 0.5, line(0).a + 1.4);
  return (
    <Panggung amb="#26343e" bloom={0.36} from={[135, 256, 1.2]} to={[135, 246, 1.34]} sinar={[{ x: 120, y: 240, r: 200, c: TKP, i: 0.95 }, { x: 230, y: 330, r: 130, c: "#ff8a5a", i: 0.35 }]}>
      <Par d={0.8}><Cucian motor={false} rak={false} /></Par><Par><Ratna x={135} y={452} s={1.2} eyes="half" look={[k > 0.4 ? 3 : -3, 0]} brow="flat" mouth="flat" head={k > 0.4 ? 5 : -5} la={[8, 6]} ra={[24 - k * 6, 118 + k * 22]} /><clipPath id="saku"><rect x={60} y={150} width={150} height={171} /></clipPath><g clipPath="url(#saku)"><Foto id="s7" x={162 - k * 12} y={302 + k * 32} s={0.36} r={8} sisi="kiri" /></g></Par>
    </Panggung>
  );
};
