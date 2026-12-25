import React from "react";
import { Ghost, Ground, Hills, Lamp, Mbah, Par, Sky, Stage, Stall, Sun, osc, pop, ramp, useShot } from "../kit";

export const S24: React.FC = () => {
  const { t, q } = useShot(); const B = (i: number) => pop(t, 0.25 + i * 0.22), L = (i: number) => ramp(t, 2.5 + i * 0.28, 2.7 + i * 0.28);
  return (
    <Stage mood="dusk" from={[135, 232, 1.32]} to={[135, 262, 1.03]}>
      <Par d={0.1}><Sky m="dusk" /><Sun x={64} y={178} /></Par><Hills m="dusk" y={285} />
      <Par d={0.8}><Ground m="dusk" y={325} /><Stall x={44} y={352} s={0.72} up={B(0)} on={L(0)} /><Stall x={136} y={342} s={0.62} up={B(1)} on={L(1)} c={["#3f4a2f", "#c9a46a"]} seed="t2" /><Stall x={226} y={352} s={0.72} up={B(2)} on={L(2)} c={["#53304a", "#caa777"]} seed="t3" />
        {t > 1.3 && [[24, 380, 0], [82, 374, 1], [168, 372, 2], [204, 384, 3], [252, 380, 4]].map(([x, y, v]) => <Ghost key={v} v={v} x={x + osc(q, 5 + v, 8, v * 0.2)} y={y + osc(q, 1.1, 1, v * 0.3)} s={0.54} opacity={ramp(t, 1.3 + v * 0.18, 1.8 + v * 0.18)} head={osc(q, 3, 8, v * 0.2)} />)}
        <path d="M-20 218 Q70 262 135 236 T290 214" stroke="#2d1810" strokeWidth="1.5" fill="none" />{[18, 74, 132, 190, 246].map((x, i) => <Lamp key={x} x={x} y={[242, 262, 250, 246, 240][i]} on={ramp(t, 2.3 + i * 0.2, 2.5 + i * 0.2)} s={0.42} />)}</Par>
      <Par d={1.1}><Stall x={20} y={448} s={1.18} up={B(3)} on={L(3)} seed="t4" /><Stall x={254} y={452} s={1.18} up={B(4)} on={L(4)} c={["#2f4650", "#c9a46a"]} seed="t5" /><Mbah back x={136} y={468} s={0.82} head={osc(q, 4, 7)} /></Par>
    </Stage>
  );
};
