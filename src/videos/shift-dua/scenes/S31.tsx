import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { Pabrik, PakHadi, Sari, Wati } from "../tokoh";

export const S31: React.FC = () => {
  const { t, dur } = useShot(); const k = ramp(t, 1.2, dur - 0.6);
  return (
    <Panggung amb="#5a4c48" bloom={0.5} from={[135, 262, 1.03]} to={[135, 236, 1.16]} sinar={[{ x: 135, y: 170, r: 220 + k * 80, c: "#ffe2a8", i: 1 }, { x: 135, y: 420, r: 170, c: BOHLAM, i: 0.6 }]}>
      <Par d={0.8}><Pabrik jalan={0} nyala={() => 0.7} baris={false} />{[-34, -14, 8, 30].map((a, i) => <path key={a} d="M-9 0 L-34 460 H34 L9 0Z" fill="#fff0c0" opacity={0.1 + k * 0.08} transform={`translate(135 20) rotate(${a + osc(t, 6, 2, i * 0.3)})`} />)}</Par><Par><g opacity={1 - k} transform={`translate(0 ${-k * 70})`}><Wati x={135} y={396} s={1.02} eyes={k > 0.1 ? "closed" : "open"} mouth="smile" noBlink shadow={false} /></g>{Array.from({ length: 14 }, (_, i) => { const u = (t * 0.22 + i / 14) % 1; return <circle key={i} cx={60 + ((i * 47) % 150) + Math.sin(u * 6 + i) * 8} cy={390 - u * 300} r={1.8} fill="#ffe9b0" opacity={k * Math.sin(u * Math.PI)} />; })}</Par><Par d={1.15}><Sari back x={52} y={560} s={1.3} head={4} /><PakHadi back x={222} y={564} s={1.3} head={-4} /></Par>
    </Panggung>
  );
};
