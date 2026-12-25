import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Gelas, Pojok } from "../../warung-alas-1/tokoh";
import { AYU, Meja } from "../tokoh";

export const S15: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.9, 1.5);
  return (
    <Panggung amb="#1a1a30" bloom={0.34} from={[135, 250, 1.04]} to={[135, 246, 1.16]} sinar={[{ x: 40, y: 170, r: 250, c: BOHLAM, i: 0.9, fl: 0.06 }, { x: 240, y: 300, r: 160, c: AYU, i: 0.6 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas x={116} y={590} s={1.95} eyes="wide" noBlink brow="sad" mouth={k > 0.5 ? "open" : "flat"} look={[k * 1.5 + 1.5, 3.4]} head={6} /><Meja y={404} /></Par><Par d={1.15}><Gelas x={206} y={402} s={2.3} isi={0.5} /></Par>
    </Panggung>
  );
};
