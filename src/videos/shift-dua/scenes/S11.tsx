import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { DINGIN, NEON, Pabrik, Pekerja, Sari, Wati } from "../tokoh";

export const S11: React.FC = () => {
  const { t, talk, line } = useShot(); const k = ramp(t, line(0).a - 0.2, line(0).a + 0.1);
  return (
    <Panggung amb="#24323a" bloom={0.34} from={[135, 250, 1.05]} to={[135, 230, 1.42]} sinar={[{ x: 135, y: 200, r: 230, c: DINGIN, i: 0.9, fl: 0.1 }, { x: 135, y: 60, r: 200, c: NEON, i: 0.6, fl: 0.2 }]}>
      <Par d={0.7}><Pabrik jalan={0} nyala={(i) => (i === 1 ? 0.6 + Math.sin(t * 31) * 0.4 : 1)} /></Par><Par d={0.9}><Pekerja v={0} x={22} y={540} s={1.5} look={[-1, 0]} /><Sari x={250} y={544} s={1.5} look={[1, 0]} /></Par><Par><Wati pucat x={135} y={590} s={1.9} eyes={k > 0.5 ? "open" : "closed"} talk={talk("Wati") * 0.4} mouth={t > line(0).b + 0.4 ? "smile" : "flat"} head={0} /></Par>
    </Panggung>
  );
};
