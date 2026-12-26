import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { HPB } from "../../angkot-terakhir/tokoh";
import { NEON, Pabrik, PakHadi } from "../tokoh";

export const S16: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 1, line(0).a + 1.4);
  return (
    <Panggung amb="#2a383e" bloom={0.34} from={[135, 250, 1.03]} to={[135, 236, 1.36]} sinar={[{ x: 180, y: 220, r: 190, c: HPB, i: 0.8 }, { x: 80, y: 130, r: 240, c: NEON, i: 0.8 - k * 0.35, fl: 0.08 }]}>
      <Par d={0.7}><Pabrik jalan={0.6} /></Par><Par><PakHadi x={128} y={590} s={1.92} eyes={k > 0.5 ? "wide" : "open"} noBlink={k > 0.5} brow={k > 0.5 ? "sad" : "flat"} mouth={k > 0.5 ? "open" : "flat"} look={[0, 0]} head={-4} /><g transform="translate(196 264) rotate(12)"><rect x={-13} y={-34} width={26} height={66} rx={5} fill="#101015" filter="url(#sh)" /></g><path filter="url(#cut)" d="M184 490 L178 298 Q172 268 190 262 Q214 256 216 276 Q220 302 214 320 L238 490Z" fill="#8a8f86" /><path filter="url(#cut)" d="M178 304 Q170 270 184 262 L208 258 Q220 266 216 304Z" fill="#9c6843" /></Par>
    </Panggung>
  );
};
