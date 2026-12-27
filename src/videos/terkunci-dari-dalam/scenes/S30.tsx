import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { FAJAR, Yoga, Ratna, Dito, Cucian, Tangan } from "../tokoh";

export const S30: React.FC = () => {
  const { t, line, dur } = useShot(); const c = line(0).a + 2.75; const k = ramp(t, 0.1, 1, 0, 1, Easing.out(Easing.quad)), b = ramp(t, 1.4, 2.4);
  if (t < c) return (
    <Panggung amb="#6a5644" bloom={0.4} from={[135, 256, 1.04]} to={[135, 236, 1.2]} ease={() => t / c} sinar={[{ x: 100, y: 190, r: 260, c: FAJAR, i: 1 }]}>
      <Par><rect x={-250} y={-250} width={800} height={1000} fill="#8a5a34" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M-250 ${-30 + i * 62} Q140 ${-40 + i * 62} 550 ${-26 + i * 62}`} stroke="#0003" strokeWidth="2.4" fill="none" />)}<g transform={`translate(${(1 - k) * 40} ${(1 - k) * 240})`}><g transform="translate(130 200)" filter="url(#sh)"><path d="M-34 -40 L0 -50 L34 -40 V8 Q28 40 0 52 Q-28 40 -34 8Z" fill="#c2943a" /><path d="M-26 -33 L0 -41 L26 -33 V7 Q21 32 0 42 Q-21 32 -26 7Z" fill="#6e4f22" /><path d="M0 -26 L7 -8 L26 -7 L11 5 L16 23 L0 12 L-16 23 L-11 5 L-26 -7 L-7 -8Z" fill="#f0d27a" /></g><g transform={`translate(${b * 60} ${b * 200})`}><Tangan x={142} y={300} s={1.4} c="#bd8656" lengan="#8d7450" /></g></g></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#5a4a4a" bloom={0.5} from={[135, 262, 1.14]} to={[135, 262, 1.02]} ease={() => (t - c) / (dur - c)} redup={ramp(t, dur - 0.35, dur)} sinar={[{ x: 112, y: 270, r: 250, c: FAJAR, i: 1 }]}>
      <Par><Cucian motor={false} rak={false} buka={0.97} /><path d="M34 390 H190 L270 620 H-60Z" fill="#fff0cf" opacity=".5" /><g opacity=".95"><Ratna back x={88} y={404} s={0.84} la={[-14, -30]} ra={[14, 30]} /><Yoga back handuk={false} x={138} y={404} s={0.84} /></g></Par><Par d={1.2}><Dito back x={214} y={506} s={1.12} head={-8} la={[8, 4]} ra={[-14, -4]} hold={<path d="M-12 4 H14 V34 H-12Z" fill="#f2ead2" />} /></Par>
    </Panggung>
  );
};
