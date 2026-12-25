import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan, Lampu } from "../../warung-alas-1/tokoh";

export const S21: React.FC = () => {
  const { t, line } = useShot(); const p = line(0).a + 1.25; const g = t < p ? (Math.floor(t * 12) % 3 === 0 ? 0.4 : 0.85) : Math.max(0, 0.4 - (t - p) * 1.1);
  return (
    <Panggung amb={t < p ? "#10142a" : "#05060c"} bloom={0.5} from={[135, 246, 1.1]} to={[135, 236, 1.4]} sinar={[{ x: 135, y: 236, r: t < p ? 220 : 50, c: t < p ? BOHLAM : "#ff6a2a", i: g }]}>
      <Hutan /><Par><path filter="url(#cut)" d="M-120 96 L-20 -60 H290 L390 96 Q135 78 -120 96Z" fill="#6a5535" /><Lampu x={135} y={236} s={3} on={t < p ? g : 0} tali={60} r={osc(t, 1.8, 5)} /></Par>
    </Panggung>
  );
};
