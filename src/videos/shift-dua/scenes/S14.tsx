import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { DINGIN, NEON, Sari, Toilet, Wati } from "../tokoh";

export const S14: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 1.5, 1.7); const f = t > 1.35 && t < 1.65 ? 0.2 : 1;
  return (
    <Panggung amb="#26363a" bloom={0.38} redup={t > 1.35 && t < 1.5 ? 0.75 : 0} shake={t > 1.6 && t < 1.85 ? 6 : 0} from={[135, 262, 1.02]} to={[146, 250, 1.16]} sinar={[{ x: 135, y: 90, r: 260, c: NEON, i: 0.95 * f }, { x: 192, y: 240, r: 140, c: DINGIN, i: 0.3 + k * 0.6 }, { x: 206, y: 420, r: 130, c: DINGIN, i: 0.95 }, { x: 60, y: 420, r: 130, c: NEON, i: 0.8 }]}>
      <Par d={0.8}><Toilet /><g filter="url(#sh)"><rect x={22} y={70} width={226} height={196} rx={8} fill="#cfd8d4" /></g><clipPath id="cm"><rect x={30} y={78} width={210} height={180} rx={4} /></clipPath><g clipPath="url(#cm)"><rect x={0} y={60} width={300} height={220} fill="#5f7d80" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${50 + i * 50} 60 V280 M0 ${100 + i * 44} H300`} stroke="#0002" strokeWidth="1.4" />)}<rect x={170} y={96} width={62} height={180} fill="#2a3a3e" /><Sari x={88} y={374} s={1.12} eyes={t > 1.8 ? "wide" : "open"} look={[t > 1.8 ? 3.5 : 0, t > 1.8 ? 0 : 3]} brow={t > 1.8 ? "sad" : "flat"} noBlink mouth={t > 2 ? "open" : "flat"} /><path d="M30 78 L110 78 L50 258 H30Z" fill="#fff" opacity=".1" /></g></Par><rect x={-250} y={322} width={800} height={24} fill="#dfe6e0" filter="url(#sh)" /><rect x={-250} y={346} width={800} height={400} fill="#5c7674" /><Par d={1.15}><Sari back x={74} y={654} s={1.5} head={t > 1.8 ? 6 : 0} /><Wati pucat back x={200} y={650} s={1.5} head={0} /></Par>
    </Panggung>
  );
};
