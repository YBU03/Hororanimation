import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Hutan } from "../../warung-alas-1/tokoh";
import { AYU, Ayu, Meja } from "../tokoh";

export const S16: React.FC = () => {
  const { t, line } = useShot(); const u = ramp(t, 0.1, 0.9); const b = line(0).a + 1.25; const s = ramp(t, b, b + 0.8); const c = Math.cos(s * Math.PI);
  return (
    <Panggung amb="#17162e" bloom={0.34} from={[135, 250, 1.02]} to={[150, 240, 1.18]} sinar={[{ x: 30, y: 200, r: 220, c: BOHLAM, i: 0.8, fl: 0.08 }, { x: 206, y: 210, r: 200, c: AYU, i: 0.85 }]}>
      <Hutan /><Par><g transform={`translate(196 0) scale(${Math.max(0.06, Math.abs(c))} 1) translate(-196 0)`}><Ayu x={196} y={520 - u * 40} s={1.5} back={c < 0} look={[s * 4, 0]} head={c < 0 ? 0 : s * 8} senyum={s * 0.7} /></g><Meja y={402} /></Par><Par d={1.25}><Bagas x={62} y={636} s={1.95} eyes="wide" noBlink brow="sad" mouth="flat" look={[-1, 3.6]} head={-5} /></Par>
    </Panggung>
  );
};
