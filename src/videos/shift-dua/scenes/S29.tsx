import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { AnakBaru, DINGIN, Lorong, NEON, Wati } from "../tokoh";

export const S29: React.FC = () => {
  const { t, talk, line } = useShot(); const b = line(0).b; const k = ramp(t, b + 0.1, b + 1);
  return (
    <Panggung amb="#2c3a40" bloom={0.36} from={[135, 250, 1.04]} to={[162, 232, 1.32]} sinar={[{ x: 90, y: 190, r: 210, c: NEON, i: 0.9 - k * 0.4 }, { x: 216, y: 200, r: 150, c: DINGIN, i: 0.1 + k * 0.85 }]}>
      <Par d={0.7}><Lorong pintu={1} /></Par><Par d={0.88}><g opacity={0.12 + k * 0.88}><Wati pucat x={214} y={548} s={1.56} eyes="open" mouth={k > 0.7 ? "smile" : "flat"} look={[-1, 0]} head={-k * 6} /></g></Par><Par><AnakBaru x={102} y={594} s={1.86} talk={talk("Anak Baru")} mouth="smile" eyes={t > b ? "happy" : "open"} head={3} /></Par>
    </Panggung>
  );
};
