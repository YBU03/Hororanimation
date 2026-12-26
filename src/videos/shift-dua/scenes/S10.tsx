import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { NEON, Pabrik, PakHadi } from "../tokoh";

export const S10: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#3a4a4c" bloom={0.3} from={[135, 250, 1.04]} to={[135, 244, 1.14]} sinar={[{ x: 120, y: 160, r: 280, c: NEON, i: 0.95 }]}>
      <Par d={0.7}><Pabrik jalan={0} /></Par><Par><PakHadi x={128} y={590} s={1.9} talk={talk("Pak Hadi")} look={[t < 0.9 ? 0 : 2, t < 0.9 ? 2.6 : 0]} head={3} brow={t > 1 ? "up" : "flat"} /><g transform="translate(206 414) rotate(8)"><rect x={-40} y={-50} width={80} height={104} rx={4} fill="#6e4728" filter="url(#sh)" /><rect x={-34} y={-42} width={68} height={90} fill="#efe9d6" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-27 ${-28 + i * 15} H16`} stroke="#3a2a20" strokeWidth="3" opacity=".6" />)}</g></Par>
    </Panggung>
  );
};
