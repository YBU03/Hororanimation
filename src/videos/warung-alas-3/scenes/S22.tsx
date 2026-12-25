import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";

export const S22: React.FC = () => {
  const { t } = useShot(); const M = [[40, 190], [86, 150], [206, 160], [240, 214], [60, 262], [150, 120], [196, 268], [120, 214]];
  return (
    <Panggung amb="#030306" bloom={0} from={[135, 240, 1]} to={[135, 240, 1.14]} sinar={[]} depan={<Par>{M.map(([x, y], i) => { const o = ramp(t, 0.35 + i * 0.27, 0.5 + i * 0.27) * ((t * 0.7 + i * 0.37) % 1 < 0.06 ? 0 : 1); return [-1, 1].map((e) => <circle key={`${i}${e}`} cx={x + e * (5 + (i % 3) * 1.5)} cy={y} r={1.7 + (i % 3) * 0.4} fill={i === 5 ? "#ff6a2a" : "#e6eeff"} opacity={o} />); })}</Par>}>
      <rect x={-100} y={-100} width={500} height={700} fill="#000" />
    </Panggung>
  );
};
