import React from "react";
import { Ibu, Par, Room, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../cahaya";

export const S24: React.FC = () => {
  const { t } = useShot(); const o = ramp(t, 0.1, 0.8);
  return (
    <Panggung amb="#4a3a48" bloom={0.3} from={[135, 262, 1.02]} to={[142, 236, 1.18]} sinar={[{ x: -10, y: 210, r: 250, c: "#ffcf94", i: 0.95 }, { x: 176, y: 232, r: 90, c: "#ffdca8", i: 0.4 + o * 0.35 }]}>
      <Par><Room /><g filter="url(#cut)"><rect x={104} y={88} width={146} height={300} fill="#5a351e" /></g><rect x={114} y={98} width={126} height={280} fill="#1c100a" />
        {[168, 250, 322].map((y) => <rect key={y} x={114} y={y} width={126} height={6} fill="#6d4427" filter="url(#sh)" />)}
        <g filter="url(#sh)">{[["#93485a", 0], ["#7f6b90", 1], ["#c2a064", 2], ["#4f6a72", 3]].map(([c, i]) => <rect key={i as number} x={120} y={238 - (i as number) * 11} width={42} height={11} rx={4} fill={c as string} />)}{["#6e5538", "#93485a", "#a3a08c"].map((c, i) => <rect key={c} x={120 + i * 2} y={310 - i * 12} width={60} height={12} rx={4} fill={c} />)}{["#5a6a8c", "#d6ccb4"].map((c, i) => <rect key={c} x={176} y={156 - i * 11} width={54} height={12} rx={4} fill={c} />)}</g>
        <rect x={172} y={236} width={58} height={13} rx={3} fill="none" stroke="#ffe6b8" strokeWidth="1.4" strokeDasharray="4 3" opacity={ramp(t, 1, 1.6, 0, 0.9)} /><path d="M176 248 h50" stroke="#c9b48c" strokeWidth="2" opacity=".5" />
        <path filter="url(#sh)" d={`M250 88 L${250 - (1 - o) * 73 + o * 22} ${88 + o * 10} V${388 + o * 8} L250 388Z M104 88 L${104 + (1 - o) * 73 - o * 22} ${88 + o * 10} V${388 + o * 8} L104 388Z`} fill="#74482a" />
        <Ibu x={66} y={458} s={1.14} eyes="wide" brow="up" mouth="open" look={[4, -1]} head={5} ra={[-ramp(t, 0.8, 1.5, 58, 24), ramp(t, 0.8, 1.5, -20, 150)]} noBlink={t > 0.8} /></Par>
    </Panggung>
  );
};
