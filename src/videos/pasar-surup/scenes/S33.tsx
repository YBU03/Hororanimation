import React from "react";
import { Bayu, Damar, Par, Phone, Stage, Tx, osc, ramp, useShot } from "../kit";

export const S33: React.FC = () => {
  const { t, q } = useShot(); const sc = ramp(t, 1.4, 4, 0, 150); const n = (0.9 + ramp(t, 0.2, 3.4, 0, 0.3)).toFixed(2).replace(".", ","); const cap = ["HILANG", "PART 2", "PART 9", "PART 10", "PART 12", "PART 14", "PART 17", "LIVE", "PART 21"];
  return (
    <Stage mood="night" from={[135, 250, 1.05]} to={[135, 246, 1.18]} tint={0.08}>
      <rect x={-100} y={-100} width={500} height={700} fill="#141a30" />
      <Par><Phone rot={osc(q, 4, 0.8)}><rect width={170} height={314} fill="#0d111c" /><g transform={`translate(0 ${-sc * 0.62})`}><rect width={170} height={74} fill="#35426a" /><path d="M0 74 L40 30 L66 52 L110 12 L170 74Z" fill="#56689a" /><circle cx={85} cy={76} r={33} fill="#d5dbe6" />
          <clipPath id="av"><circle cx={85} cy={76} r={30} /></clipPath><g clipPath="url(#av)"><rect x={50} y={40} width={70} height={70} fill="#8ea39d" /><Bayu x={85} y={226} s={0.84} mouth="smile" shadow={false} /></g>
          <Tx x={85} y={128} s={13} c="#fff" w={800}>@bayu.pendaki</Tx><Tx x={85} y={148} s={13} c="#ffcf73" w={800}>{`${n} jt pengikut`}</Tx><Tx x={85} y={163} s={8} c="#93a0be">Demi sahabatku, Damar.</Tx>
          {cap.map((c, i) => <g key={c} transform={`translate(${5 + (i % 3) * 54} ${174 + Math.floor(i / 3) * 74})`}><rect width={51} height={70} rx={3} fill={["#6b3f34", "#3f5a52", "#4a4470"][i % 3]} /><path d="M0 70 L18 34 L30 48 L40 30 L51 50 V70Z" fill="#0004" /><Tx x={25.5} y={18} s={8} c="#fff" w={800}>{c}</Tx><path d="M21 28 L33 35 L21 42Z" fill="#fff" opacity=".85" /></g>)}</g><rect y={222} width={170} height={92} fill="#0d111c" opacity={0.72} /></Phone>
        {Array.from({ length: 9 }, (_, i) => { const a = 0.1 + i * 0.4; const k = t - a; return k > 0 && k < 1.6 ? <g key={i} transform={`translate(${204 + osc(k, 1, 8, i * 0.3) + (i % 3) * 14} ${330 - k * 110}) scale(${0.8 + (i % 2) * 0.4})`} opacity={1 - k / 1.6}><path filter="url(#sh)" d="M0 8 C-14 -3 -8 -14 0 -6 C8 -14 14 -3 0 8Z" fill="#e8483f" /></g> : null; })}</Par>
    </Stage>
  );
};
