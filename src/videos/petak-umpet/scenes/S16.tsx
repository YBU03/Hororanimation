import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { API, Panggung } from "../../suara-bapak/cahaya";
import { BULAN, RACUN, Peniru, Bambu } from "../tokoh";

export const S16: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const n = t > b - 0.15; const k = ramp(t, 0.3, b - 0.4);
  return (
    <Panggung amb="#0e1630" bloom={0.38} shake={n && t < b + 0.3 ? 5 : 0.4} from={[135, 300, 1.02]} to={[138, 226, n ? 1.7 : 1.4]} sinar={[{ x: 135, y: 230, r: 190, c: BULAN, i: 0.5 + k * 0.4 }, { x: 146, y: 214, r: 100, c: RACUN, i: n ? 0.9 : 0.15 }, { x: 135, y: 480, r: 150, c: API, i: 0.7 * (1 - k), fl: 0.2 }]}>
      <Par d={0.8}><rect x={-250} y={-250} width={800} height={900} fill="#1a2750" />{Array.from({ length: 11 }, (_, i) => <Bambu key={i} x={-60 + i * 40} w={12} c="#16243e" halus seed={"t" + i} miring={(i - 5) * 1.6} dasar={560} />)}</Par><Par><Bambu x={92} w={26} c="#2e5046" seed="u1" miring={-2} dasar={600} /><Bambu x={188} w={26} c="#2e5046" seed="u2" miring={3} dasar={600} /><g opacity={0.25 + k * 0.75}><Peniru x={138} y={342} s={0.86} eyes="wide" mata={n ? 1 : 0} senyum={n ? 1 : 0} head={n ? 26 : 8} la={[96, 24]} ra={[-96, -24]} ll={[44, -70]} rl={[-44, 70]} shadow={false} /></g></Par>
    </Panggung>
  );
};
