import React from "react";
import { Damar, Par, RED, Room, Stage, Tx, osc, ramp, useShot } from "../kit";

export const S02: React.FC = () => {
  const { t } = useShot();
  return (
    <Stage mood="homeNight" from={[104, 330, 1.12]} to={[158, 214, 1.16]}>
      <Par d={0.8}><Room night />
        <g transform={`rotate(${osc(t, 5, 1)} 214 92)`} filter="url(#cut)"><rect x={176} y={94} width={76} height={92} fill="#efe6cf" /><rect x={176} y={94} width={76} height={24} fill={RED} /><circle cx={214} cy={92} r={3} fill="#333" /><Tx x={214} y={110} s={11} c="#fff" ls={1}>OKTOBER</Tx><Tx x={214} y={156} s={24} w={900}>2024</Tx></g>
      </Par>
      <Par d={1.1}><Damar x={92} y={490} s={1.9} wet eyes="wide" look={[ramp(t, 1.6, 2.4, 0, 3.4), -1]} head={ramp(t, 1.6, 2.4, 0, 5)} la={[7, 4]} ra={[-7, -4]} />
        {[0, 1, 2].map((i) => { const k = (t * 0.8 + i / 3) % 1; return <ellipse key={i} cx={80 + i * 34} cy={486} rx={6 + k * 34} ry={1.5 + k * 6} fill="none" stroke="#b9dcea" strokeWidth="1.4" opacity={1 - k} />; })}</Par>
    </Stage>
  );
};
