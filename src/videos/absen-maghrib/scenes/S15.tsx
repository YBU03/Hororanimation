import React from "react";
import { Ibu, Par, Room, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Kursi, LAMPU, Meja, SOSOK, Sosok } from "../tokoh";

export const S15: React.FC = () => {
  const { t, talk, line } = useShot(); const k = ramp(t, line(0).b - 1.3, line(0).b - 0.4);
  return (
    <Panggung amb="#33241f" bloom={0.32} from={[135, 256, 1.02]} to={[150, 246, 1.22]} sinar={[{ x: 70, y: 200, r: 250, c: LAMPU, i: 0.95, fl: 0.08 }, { x: 222, y: 280, r: 110, c: SOSOK, i: 0.2 + k * 0.7 }]}>
      <Par><Room night /></Par><Par d={0.85}><path d="M222 -200 V150" stroke="#2a2018" strokeWidth="2" /><path d="M202 164 Q222 136 242 164Z" fill="#7a3f2a" filter="url(#sh)" /><Kursi x={222} y={416} s={1.02} /><Sosok x={222} y={428} s={0.86} senyum={k * 0.75} look={[-1, 0]} head={k * -13} la={[20, -60]} ra={[-20, 60]} /><Meja x={222} y={360} w={120} /></Par>
      <Par><Ibu x={92} y={590} s={1.95} eyes="wide" brow="sad" look={[-3.6, 0]} mouth="flat" talk={talk("Ibu")} head={-5} la={[24, -120]} /></Par>
    </Panggung>
  );
};
