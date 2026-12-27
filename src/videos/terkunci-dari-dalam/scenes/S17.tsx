import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LALU, Samar, RatnaKecil, MotorS, Cucian, Tangan, Kopi, Tetes } from "../tokoh";

export const S17: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a, c1 = a + 1.35, c2 = a + 3.6;
  if (t < c1) return (
    <Panggung amb="#4a2a20" bloom={0.4} from={[135, 246, 1.08]} to={[135, 240, 1.2]} ease={() => t / c1} sinar={[{ x: 110, y: 200, r: 210, c: LALU, i: 1 }]}>
      <Par><rect x={-250} y={-250} width={800} height={1000} fill="#6e4630" />{Array.from({ length: 27 }, (_, i) => <path key={i} d={`M${-230 + i * 30} -250 V700`} stroke="#0003" strokeWidth="2" />)}<RatnaKecil x={135} y={590} s={1.95} eyes="wide" noBlink brow="sad" mouth="sad" look={[0, 0]} /><Tetes x={110} y={258 + t * 14} s={1.5} /><Tetes x={160} y={262 + t * 10} s={1.5} /></Par>
    </Panggung>
  );
  if (t < c2) return (
    <Panggung amb="#5a3a30" bloom={0.42} from={[135, 262, 1.04]} to={[150, 246, 1.24]} ease={() => (t - c1) / (c2 - c1)} sinar={[{ x: 100, y: 230, r: 240, c: LALU, i: 1 }, { x: 220, y: 330, r: 170, c: "#ffd9a0", i: 0.6 }]}>
      <Par d={0.85}><Cucian buka={0.94} motor={false} rak={false} /></Par><Par><MotorS x={78} y={452} s={1.35} /><Samar x={190} y={484} s={1.32} eyes="half" look={[-3, 0]} head={-4} la={[6, 4]} ra={[-6, -4]} /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#3a241c" bloom={0.36} from={[135, 262, 1.04]} to={[135, 254, 1.26]} ease={() => (t - c2) / 2.2} sinar={[{ x: 130, y: 260, r: 180, c: LALU, i: 1 }]}>
      <Par d={0.8}><rect x={-250} y={-250} width={800} height={590} fill="#5a4034" /><rect x={-250} y={330} width={800} height={400} fill="#7a4c2c" /><path d="M-250 330 H550" stroke="#2a1810" strokeWidth="5" /></Par><Par><ellipse cx={135} cy={342} rx={76} ry={13} fill="#b9c2c2" filter="url(#sh)" /><Kopi x={135} y={340} s={3.1} uap={1} /><g transform={`translate(${ramp(t, c2 + 0.5, c2 + 1.5) * 150} ${ramp(t, c2 + 0.5, c2 + 1.5) * -30})`}><Tangan x={206} y={170} s={1.25} r={-118} c="#22252e" lengan="#3b4258" /></g></Par>
    </Panggung>
  );
};
