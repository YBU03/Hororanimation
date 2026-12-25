import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, PUCAT } from "../../warung-alas-1/tokoh";

export const S16: React.FC = () => {
  const { t, line } = useShot(); const s = line(0).a + 0.95; const a = Math.floor(Math.min(t, s) * 2) * 6 - 24 + (t > s ? osc(t, 0.12, 1) * Math.max(0, 1 - (t - s) * 3) : 0); const k = ramp(t, s, s + 1.2);
  return (
    <Panggung amb="#201c30" bloom={0.34} from={[135, 210, 1.1]} to={[135, 196, 1.46]} sinar={[{ x: 100, y: 190, r: 240, c: BOHLAM, i: 0.95 - k * 0.6 }, { x: 170, y: 200, r: 230, c: PUCAT, i: k * 0.6 }]}>
      <Par d={0.9}><rect x={-250} y={-250} width={800} height={900} fill="#6b4a30" />{Array.from({ length: 28 }, (_, i) => <path key={i} d={`M${-220 + i * 26} -250 V672`} stroke="#0003" strokeWidth="1.5" />)}</Par><Par><g transform="translate(135 200)" filter="url(#sh)"><circle r={78} fill="#4a301e" /><circle r={65} fill="#efe5cb" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -60 V-52" transform={`rotate(${i * 30})`} stroke="#2a1a10" strokeWidth={i % 3 ? 2 : 4.5} />)}<path d="M0 6 V-34" transform="rotate(118)" stroke="#2a1a10" strokeWidth="6" strokeLinecap="round" /><path d="M0 8 V-48" transform="rotate(-6)" stroke="#2a1a10" strokeWidth="4" strokeLinecap="round" /><path d="M0 14 V-52" transform={`rotate(${a})`} stroke="#b03224" strokeWidth="2" /><circle r={4.5} fill="#2a1a10" /></g></Par>
    </Panggung>
  );
};
