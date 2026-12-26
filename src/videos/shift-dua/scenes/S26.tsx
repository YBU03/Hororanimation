import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { NEON, Pabrik, PakHadi, Pekerja, Sari } from "../tokoh";

export const S26: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(1).a - 0.2, line(1).a + 1.2);
  return (
    <Panggung amb="#33302e" bloom={0.4} from={[135, 262, 1.03]} to={[135, 252, 1.16]} sinar={[{ x: 135, y: 330, r: 220, c: BOHLAM, i: 0.95 }, { x: 135, y: 110, r: 260, c: NEON, i: 0.15 + k * 0.6 }]}>
      <Par d={0.8}><Pabrik jalan={0} nyala={() => 0.1 + k * 0.9} baris={false} /></Par><Par>{([[34, 0], [96, 9], [172, 8], [238, 1]] as const).map(([x, v], i) => { const p = { x, y: 500 + (i % 3 ? 14 : 0), s: 1.24, eyes: "closed" as const, noBlink: true, head: (i % 2 ? -4 : 4), la: [-30, -112] as [number, number], ra: [30, 112] as [number, number] }; return v === 9 ? <Sari key={x} {...p} /> : v === 8 ? <PakHadi key={x} {...p} /> : <Pekerja key={x} v={v} {...p} />; })}{[70, 135, 200].map((x) => <g key={x}><rect x={x - 5} y={436} width={10} height={26} rx={2} fill="#efe5cb" /><path d={`M${x} ${418 + osc(t, 0.5, 1.5, x)} q7 10 0 16 q-7 -6 0 -16Z`} fill="#ffb84a" /></g>)}</Par>
    </Panggung>
  );
};
