import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { HPB, LayarHP } from "../tokoh";

export const S05: React.FC = () => {
  const { t } = useShot(); const v = (i: number) => (Math.floor(t * 1.7 + i * 0.5) % 2 === 0 ? Math.sin(t * 90 + i) * 1.6 : 0);
  return (
    <Panggung amb="#121c28" bloom={0.44} shake={0.8} from={[90, 282, 1.12]} to={[178, 282, 1.18]} sinar={[0, 1, 2].map((i) => ({ x: 45 + i * 92, y: 270, r: 95, c: HPB, i: v(i) ? 1 : 0.65 }))}>
      <Par d={0.8}><rect x={-250} y={-250} width={800} height={900} fill="#6e3a34" /></Par><Par>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${45 + i * 92} 0)`}><path filter="url(#cut)" d="M-44 60 Q-50 190 -40 260 H40 Q50 190 44 60Z" fill={["#5b6b7a", "#7a6a58", "#5f7263"][i]} /><path filter="url(#cut)" d="M-44 246 Q0 226 44 246 Q52 330 40 520 H6 L0 350 L-6 520 H-40 Q-52 330 -44 246Z" fill={["#33383e", "#3d3630", "#2f3a36"][i]} /><LayarHP x={v(i)} y={262} s={0.4} r={[-5, 4, -3][i] + v(i)} nama="Rumah" tangan={false} bat={[52, 18, 71][i]} />{[-1, 1].map((e) => <path key={e} filter="url(#cut)" transform={`translate(${e * 28} 288) scale(${e} 1)`} d="M20 -10 Q8 -26 -4 -14 L-9 2 Q-7 14 4 14 L22 12Z" fill={["#94a5a0", "#8b9a9c"][i % 2]} />)}</g>)}</Par>
    </Panggung>
  );
};
