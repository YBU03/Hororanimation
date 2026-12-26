import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { BayangMotor } from "../tokoh";

export const S08: React.FC = () => {
  const { t, dur } = useShot(); const k = ramp(t, 1.5, 2.5); const g = osc(t, 0.2, 0.8);
  return (
    <Panggung amb="#1b2140" bloom={0.4} shake={0.6} from={[135, 270, 1.04]} to={[150, 214, 1.3]} sinar={[{ x: 150, y: 190, r: 210, c: BOHLAM, i: 0.65 + k * 0.35 }, { x: 60, y: 420, r: 170, c: "#ffe9b0", i: 0.7 }]}>
      <Par d={0.9}><rect x={-250} y={-250} width={800} height={620} fill="#8a6a58" />{Array.from({ length: 90 }, (_, i) => <rect key={i} x={((i % 15) * 62 + Math.floor(i / 15) * 31 - ((t * 190) % 62)) - 260} y={64 + Math.floor(i / 15) * 48} width={58} height={44} fill="#0002" stroke="#0002" />)}<rect x={-250} y={352} width={800} height={18} fill="#5e4a40" /><BayangMotor x={150} y={350 + g} s={1.62} orang={1} c="#140f16" o={0.55 + k * 0.4} /></Par><rect x={-250} y={368} width={800} height={400} fill="#363d50" /><Par>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={((i * 120 - t * 300 + 6000) % 600) - 170} y={480} width={56} height={6} fill="#d8cfae" opacity=".8" />)}<g transform={`translate(0 ${ramp(t, dur - 0.5, dur) * 2})`} /></Par>
    </Panggung>
  );
};
