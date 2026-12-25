import React from "react";
import { Bayu, Hills, Par, Sar, Sky, Stage, osc, useShot } from "../kit";

export const S19: React.FC = () => {
  const { t, talk, line } = useShot(); const b = line(1).a;
  return (
    <Stage mood="night" from={[118, 248, 1.12]} to={[158, 238, 1.26]} tint={0.24}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" /><Par d={0.7}><circle cx={196} cy={330} r={150} fill="url(#glow)" opacity=".5" /><g filter="url(#cut)"><path d="M96 402 L176 236 L300 402Z" fill="#a4662f" /><path d="M176 236 L160 402 H206Z" fill="#6a3d1c" /></g></Par>
      <Par><Sar x={72} y={452} s={1.14} look={[3, 0]} talk={talk("Petugas")} brow="mad" head={4} ra={[-44, -74]} la={[8, 8]} hold={<g transform="translate(2 8) rotate(110)"><rect x={-16} y={-20} width={32} height={40} rx={2} fill="#efe6cf" /><path d="M-11 -12 H11 M-11 -5 H11 M-11 2 H5" stroke="#777" strokeWidth="1.4" /></g>} />
        <Bayu x={192} y={452} s={1.14} eyes={t > b - 0.4 ? "open" : "wide"} look={[t > b - 0.3 ? 3.4 : -3, t > b - 0.3 ? 1.6 : 0]} brow="sad" mouth="sad" talk={talk("Bayu")} head={t > b - 0.3 ? 9 : -3} la={[16, 60]} ra={[-16, -60]} lean={t > b ? osc(t, 0.35, 0.5) : 0} /></Par>
    </Stage>
  );
};
