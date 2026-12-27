import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LALU, RatnaKecil, YogaKecil, Dito, Foto } from "../tokoh";

export const S29: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a; const k = ramp(t, a + 0.5, a + 1.3) + ramp(t, a + 2.3, a + 3.2); const x = 52 + k * 83; const n = (i: number) => Math.max(0.12, 1 - Math.abs(k - i) * 0.85);
  return (
    <Panggung amb="#1d1a22" bloom={0.42} from={[135, 256, 1.02]} to={[135, 256, 1.1]} sinar={[{ x, y: 280, r: 130, c: LALU, i: 1 }, { x: 135, y: 460, r: 220, c: "#7a5a8a", i: 0.4 }]}>
      <Par><rect x={-250} y={-250} width={800} height={690} fill="#4a4250" /><rect x={-250} y={430} width={800} height={400} fill="#38323c" /><RatnaKecil x={52} y={470} s={1.12} eyes={n(0) > 0.6 ? "open" : "closed"} noBlink brow="mad" mouth="flat" look={[k > 0.2 ? 3 : 0, 0]} ra={[-52, -20]} la={[4, 2]} /><YogaKecil x={135} y={470} s={1} eyes={n(1) > 0.5 ? "open" : "closed"} noBlink brow="sad" mouth="flat" look={[k > 1.2 ? 3 : -2, 0]} la={[4, 2]} ra={[-52, -20]} /><Dito x={218} y={470} s={1} eyes={n(2) > 0.5 ? "open" : "closed"} noBlink brow="mad" mouth="flat" look={[0, 0]} la={[4, 2]} ra={[-4, -2]} /><Foto id="s29a" x={x + 40 - k * 17} y={390 - Math.sin((k % 1) * Math.PI) * 26} s={0.3} r={k * 14 - 8} sisi="kiri" /><Foto id="s29b" x={x + 40 - k * 17} y={390 - Math.sin((k % 1) * Math.PI) * 26} s={0.3} r={k * 14 - 8} sisi="kanan" /></Par>
    </Panggung>
  );
};
