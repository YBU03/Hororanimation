import React from "react";
import { Easing } from "remotion";
import { Grass, Par, Stage, Wall, osc, useShot } from "../kit";

export const S29: React.FC = () => {
  const { q } = useShot(); const g: [number, number] = [6, 4];
  return (
    <Stage mood="dusk" from={[135, 262, 1.02]} to={[135, 246, 2]} ease={Easing.in(Easing.quad)}>
      <rect x={-100} y={-100} width={500} height={800} fill="#8c4322" />
      <Par><Wall x0={-17} x1={330} y={386} rows={16} w={40} h={26} gap={g} seed="r" /><circle cx={135} cy={242} r={46} fill="url(#glow)" opacity={0.4 + osc(q, 1.4, 0.15)} /><rect x={118} y={230} width={34} height={23} rx={6} fill="#050202" /><path d="M-60 384 H340 V700 H-60Z" fill="#3d1c13" filter="url(#sh)" /><Grass y={392} c="#2a120c" h={20} /></Par>
    </Stage>
  );
};
