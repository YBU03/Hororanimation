import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { DINGIN, NEON, Pabrik, PakHadi, Wati } from "../tokoh";

export const S20: React.FC = () => {
  const { t } = useShot(); const h = 2.05; const n = t > h; const k = ramp(t, 0.3, 1.8);
  return (
    <Panggung amb={n ? "#1a222c" : "#26323a"} bloom={0.34} shake={n && t < h + 0.4 ? 10 : 0.5} from={[n ? 200 : 135, n ? 236 : 246, n ? 1.44 : 1.06]} to={[n ? 212 : 146, n ? 226 : 236, n ? 1.62 : 1.24]} sinar={[{ x: 100, y: 200, r: 220, c: NEON, i: 0.7 * (n ? 0.5 : 1), fl: 0.2 }, { x: 204, y: 180, r: 150, c: DINGIN, i: k * 0.9 }]}>
      <Par d={0.7}><Pabrik jalan={0} nyala={(i) => (i > 1 ? 0.2 : 0.8)} /></Par><Par d={0.9}><Wati pucat mata={n ? 1 : 0} x={208} y={560 - k * 34} s={1.66} eyes="open" head={n ? 14 : 0} look={[-1, 0]} /></Par><Par><PakHadi x={98} y={596} s={1.86} eyes="wide" noBlink brow="sad" mouth="flat" look={[n ? 3.8 : k * 3, 0]} head={k * 4} />{t > 0.5 && <path d={`M70 ${232 + ramp(t, 0.5, 2.6) * 40} q-4 8 0 11 q5 -3 0 -11Z`} fill="#d8ecf6" />}</Par>
    </Panggung>
  );
};
