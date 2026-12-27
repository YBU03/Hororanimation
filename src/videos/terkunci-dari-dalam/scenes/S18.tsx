import React from "react";
import { Par, osc, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Yoga, Samar, Cucian, Kopi } from "../tokoh";

export const S18: React.FC = () => {
  const { q, t, dur } = useShot(); const w = walk(q, 1.1, 18); const k = t / dur;
  return (
    <Panggung amb="#4a2e26" bloom={0.42} from={[135, 258, 1.04]} to={[128, 246, 1.24]} sinar={[{ x: 110 + k * 24, y: 250, r: 190, c: "#ffd9a0", i: 1 }, { x: 226, y: 220, r: 110, c: "#ff4a3a", i: 0.5 }]}>
      <Par d={0.85}><Cucian motor={false} buka={0.94} rak={false} /></Par><Par d={0.95}><g opacity={0.95}><Samar x={226} y={424} s={0.98} eyes="half" noBlink look={[-3, 0]} head={-5} /></g></Par><Par><g transform={`translate(${k * 26} 0)`}><Yoga x={98} y={448} s={1.34} eyes="happy" mouth="smile" head={osc(q, 0.9, 3)} ll={w.ll} rl={w.rl} la={[-10, -74]} ra={[10, 74]} /><ellipse cx={98} cy={328} rx={40} ry={7} fill="#b9c2c2" filter="url(#sh)" /><Kopi x={98} y={325} s={1.25} uap={1} /></g></Par>
    </Panggung>
  );
};
